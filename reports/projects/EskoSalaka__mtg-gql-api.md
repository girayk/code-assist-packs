# EskoSalaka/mtg-gql-api

The scan reported no problems. 159 of the 402 checks stayed open.

| | |
|---|---|
| Project | [EskoSalaka/mtg-gql-api](https://github.com/EskoSalaka/mtg-gql-api), "NestJs Graphql (Apollo) server that provides data available from scryfall (https://scryfall.com/docs/api) from your own database." |
| Commit | [`2286b61`](https://github.com/EskoSalaka/mtg-gql-api/tree/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 89 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 402 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 234 | The code follows the rule |
| Open | 159 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 9 | The rule does not concern this place or the installed version |
| **Total** | **402** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EskoSalaka__mtg-gql-api.csv](EskoSalaka__mtg-gql-api.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 63 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 53 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 43 | Another function builds it. |
| **Total** | **159** | |

<details>
<summary>All 159 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-AXIOS-003` | [src/modules/server-utils/services/db-update.service.ts:76](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L76) | Unresolved argument of @nestjs/axios#HttpService |
| 2 | `NEST-AXIOS-003` | [src/modules/server-utils/services/db-update.service.ts:96](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L96) | Unresolved argument of @nestjs/axios#HttpService |
| 3 | `NEST-AXIOS-003` | [src/modules/server-utils/services/db-update.service.ts:229](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L229) | Unresolved argument of @nestjs/axios#HttpService |
| 4 | `NEST-AXIOS-003` | [src/modules/server-utils/services/db-update.service.ts:275](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L275) | Unresolved argument of @nestjs/axios#HttpService |
| 5 | `NEST-DI-006` | [src/common/interceptors/dataloader.interceptor.ts:38](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/common/interceptors/dataloader.interceptor.ts#L38) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:39](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.service.ts#L39) | Unsupported or implicit key |
| 7 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:40](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.service.ts#L40) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/modules/auth/auth.service.ts:41](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.service.ts#L41) | Unsupported or implicit key |
| 9 | `NEST-DI-006` | [src/modules/card/card.service.ts:29](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.service.ts#L29) | Unsupported or implicit key |
| 10 | `NEST-DI-006` | [src/modules/card/card.service.ts:31](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.service.ts#L31) | Unsupported or implicit key |
| 11 | `NEST-DI-006` | [src/modules/card/resolvers/card-catalogs.resolver.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/resolvers/card-catalogs.resolver.ts#L16) | Unsupported or implicit key |
| 12 | `NEST-DI-006` | [src/modules/card/resolvers/card.resolver.ts:78](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/resolvers/card.resolver.ts#L78) | Unresolved registration path declaration:src/modules/card/card.service.ts#CardService |
| 13 | `NEST-DI-006` | [src/modules/deck/deck.service.ts:18](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.service.ts#L18) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/modules/deck/deck.service.ts:20](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.service.ts#L20) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/modules/deck/deck.service.ts:22](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.service.ts#L22) | Unresolved registration path declaration:src/modules/card/card.service.ts#CardService |
| 16 | `NEST-DI-006` | [src/modules/deck/deck.service.ts:23](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.service.ts#L23) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/modules/ruling/ruling.resolver.ts:44](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.resolver.ts#L44) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/modules/server-utils/controllers/health.controller.ts:8](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/controllers/health.controller.ts#L8) | Unsupported or implicit key |
| 19 | `NEST-DI-006` | [src/modules/server-utils/controllers/health.controller.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/controllers/health.controller.ts#L9) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/modules/server-utils/services/db-update.service.ts:35](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L35) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/modules/server-utils/services/db-update.service.ts:36](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L36) | Unsupported or implicit key |
| 22 | `NEST-DI-006` | [src/modules/server-utils/services/db-update.service.ts:37](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L37) | Unsupported or implicit key |
| 23 | `NEST-DI-006` | [src/modules/server-utils/services/db-update.service.ts:38](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L38) | Unsupported or implicit key |
| 24 | `NEST-DI-006` | [src/modules/server-utils/services/db-update.service.ts:39](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L39) | Unsupported or implicit key |
| 25 | `NEST-DI-006` | [src/modules/server-utils/services/db-update.service.ts:40](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L40) | Unsupported or implicit key |
| 26 | `NEST-DI-006` | [src/modules/server-utils/services/db-update.service.ts:41](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L41) | Unsupported or implicit key |
| 27 | `NEST-DI-006` | [src/modules/server-utils/services/db-update.service.ts:42](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L42) | Unsupported or implicit key |
| 28 | `NEST-DI-006` | [src/modules/server-utils/services/db-update.service.ts:43](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L43) | Unsupported or implicit key |
| 29 | `NEST-DI-006` | [src/modules/set/dataloaders/set.loader.ts:21](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/set/dataloaders/set.loader.ts#L21) | Unresolved registration path declaration:src/modules/set/set.service.ts#SetService |
| 30 | `NEST-DI-006` | [src/modules/set/set.service.ts:11](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/set/set.service.ts#L11) | Unsupported or implicit key |
| 31 | `NEST-DI-006` | [src/modules/symbology/symbology.resolver.ts:21](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/symbology/symbology.resolver.ts#L21) | Unsupported or implicit key |
| 32 | `NEST-DI-006` | [src/modules/user/user.service.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/user/user.service.ts#L9) | Unsupported or implicit key |
| 33 | `NEST-DI-009` | [src/common/interceptors/dataloader.interceptor.ts:38](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/common/interceptors/dataloader.interceptor.ts#L38) | Unsupported or implicit key |
| 34 | `NEST-DI-009` | [src/modules/auth/auth.service.ts:41](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.service.ts#L41) | Unsupported or implicit key |
| 35 | `NEST-DI-009` | [src/modules/card/card.service.ts:29](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.service.ts#L29) | Unsupported or implicit key |
| 36 | `NEST-DI-009` | [src/modules/card/resolvers/card-catalogs.resolver.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/resolvers/card-catalogs.resolver.ts#L16) | Unsupported or implicit key |
| 37 | `NEST-DI-009` | [src/modules/deck/deck.service.ts:18](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.service.ts#L18) | Unsupported or implicit key |
| 38 | `NEST-DI-009` | [src/modules/deck/deck.service.ts:20](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.service.ts#L20) | Unsupported or implicit key |
| 39 | `NEST-DI-009` | [src/modules/ruling/ruling.resolver.ts:44](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.resolver.ts#L44) | Unsupported or implicit key |
| 40 | `NEST-DI-009` | [src/modules/server-utils/services/db-update.service.ts:36](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L36) | Unsupported or implicit key |
| 41 | `NEST-DI-009` | [src/modules/server-utils/services/db-update.service.ts:37](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L37) | Unsupported or implicit key |
| 42 | `NEST-DI-009` | [src/modules/server-utils/services/db-update.service.ts:38](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L38) | Unsupported or implicit key |
| 43 | `NEST-DI-009` | [src/modules/server-utils/services/db-update.service.ts:39](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L39) | Unsupported or implicit key |
| 44 | `NEST-DI-009` | [src/modules/server-utils/services/db-update.service.ts:40](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L40) | Unsupported or implicit key |
| 45 | `NEST-DI-009` | [src/modules/server-utils/services/db-update.service.ts:41](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L41) | Unsupported or implicit key |
| 46 | `NEST-DI-009` | [src/modules/server-utils/services/db-update.service.ts:42](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L42) | Unsupported or implicit key |
| 47 | `NEST-DI-009` | [src/modules/set/set.service.ts:11](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/set/set.service.ts#L11) | Unsupported or implicit key |
| 48 | `NEST-DI-009` | [src/modules/symbology/symbology.resolver.ts:21](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/symbology/symbology.resolver.ts#L21) | Unsupported or implicit key |
| 49 | `NEST-DI-009` | [src/modules/user/user.service.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/user/user.service.ts#L9) | Unsupported or implicit key |
| 50 | `NEST-GLOBAL-001` | [src/app.module.ts:158](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L158) | Unresolved shared token |
| 51 | `NEST-GLOBAL-001` | [src/modules/card/card.module.ts:20](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L20) | Unresolved shared token |
| 52 | `NEST-GLOBAL-001` | [src/modules/ruling/ruling.module.ts:12](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L12) | Unresolved shared token |
| 53 | `NEST-GLOBAL-002` | [src/app.module.ts:158](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L158) | Unresolved shared token |
| 54 | `NEST-GLOBAL-002` | [src/modules/card/card.module.ts:20](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L20) | Unresolved shared token |
| 55 | `NEST-GLOBAL-002` | [src/modules/ruling/ruling.module.ts:12](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L12) | Unresolved shared token |
| 56 | `NEST-GLOBAL-003` | [src/app.module.ts:158](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L158) | Unresolved shared token |
| 57 | `NEST-GLOBAL-003` | [src/modules/card/card.module.ts:20](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L20) | Unresolved shared token |
| 58 | `NEST-GLOBAL-003` | [src/modules/ruling/ruling.module.ts:12](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L12) | Unresolved shared token |
| 59 | `NEST-GQL-001` | [src/common/filters/model-order-input.type.ts:56](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/common/filters/model-order-input.type.ts#L56) | Cannot verify @nestjs/graphql#registerEnumType name |
| 60 | `NEST-GQL-001` | [src/common/types/graphql-enum.ts:37](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/common/types/graphql-enum.ts#L37) | Cannot verify @nestjs/graphql#registerEnumType name |
| 61 | `NEST-GQL-006` | [src/app.module.ts:130](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L130) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRootAsync |
| 62 | `NEST-JWT-001` | [src/modules/auth/auth.service.ts:126](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.service.ts#L126) | Unresolved payload or options |
| 63 | `NEST-MOD-001` | [src/app.module.ts:40](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L40) | Unresolved import marker |
| 64 | `NEST-MOD-001` | [src/app.module.ts:44](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L44) | Unresolved import marker |
| 65 | `NEST-MOD-001` | [src/app.module.ts:94](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L94) | Unresolved import marker |
| 66 | `NEST-MOD-001` | [src/app.module.ts:130](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L130) | Unresolved import marker |
| 67 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:29](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.module.ts#L29) | Unresolved import marker |
| 68 | `NEST-MOD-001` | [src/modules/auth/auth.module.ts:30](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.module.ts#L30) | Unresolved import marker |
| 69 | `NEST-MOD-001` | [src/modules/card/card.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L16) | Unresolved import marker |
| 70 | `NEST-MOD-001` | [src/modules/card/card.module.ts:17](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L17) | Unresolved import marker |
| 71 | `NEST-MOD-001` | [src/modules/deck/deck.module.ts:12](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.module.ts#L12) | Unresolved import marker |
| 72 | `NEST-MOD-001` | [src/modules/ruling/ruling.module.ts:11](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L11) | Unresolved import marker |
| 73 | `NEST-MOD-001` | [src/modules/server-utils/server-utils.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/server-utils.module.ts#L16) | Unresolved import marker |
| 74 | `NEST-MOD-001` | [src/modules/server-utils/server-utils.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/server-utils.module.ts#L16) | Unresolved import marker |
| 75 | `NEST-MOD-001` | [src/modules/set/set.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/set/set.module.ts#L9) | Unresolved import marker |
| 76 | `NEST-MOD-001` | [src/modules/symbology/symbology.module.ts:7](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/symbology/symbology.module.ts#L7) | Unresolved import marker |
| 77 | `NEST-MOD-001` | [src/modules/user/user.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/user/user.module.ts#L9) | Unresolved import marker |
| 78 | `NEST-MOD-002` | [src/app.module.ts:40](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L40) | Unresolved import marker |
| 79 | `NEST-MOD-002` | [src/app.module.ts:44](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L44) | Unresolved import marker |
| 80 | `NEST-MOD-002` | [src/app.module.ts:94](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L94) | Unresolved import marker |
| 81 | `NEST-MOD-002` | [src/app.module.ts:130](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L130) | Unresolved import marker |
| 82 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:29](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.module.ts#L29) | Unresolved import marker |
| 83 | `NEST-MOD-002` | [src/modules/auth/auth.module.ts:30](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.module.ts#L30) | Unresolved import marker |
| 84 | `NEST-MOD-002` | [src/modules/card/card.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L16) | Unresolved import marker |
| 85 | `NEST-MOD-002` | [src/modules/card/card.module.ts:17](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L17) | Unresolved import marker |
| 86 | `NEST-MOD-002` | [src/modules/deck/deck.module.ts:12](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.module.ts#L12) | Unresolved import marker |
| 87 | `NEST-MOD-002` | [src/modules/ruling/ruling.module.ts:11](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L11) | Unresolved import marker |
| 88 | `NEST-MOD-002` | [src/modules/server-utils/server-utils.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/server-utils.module.ts#L16) | Unresolved import marker |
| 89 | `NEST-MOD-002` | [src/modules/server-utils/server-utils.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/server-utils.module.ts#L16) | Unresolved import marker |
| 90 | `NEST-MOD-002` | [src/modules/set/set.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/set/set.module.ts#L9) | Unresolved import marker |
| 91 | `NEST-MOD-002` | [src/modules/symbology/symbology.module.ts:7](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/symbology/symbology.module.ts#L7) | Unresolved import marker |
| 92 | `NEST-MOD-002` | [src/modules/user/user.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/user/user.module.ts#L9) | Unresolved import marker |
| 93 | `NEST-MOD-003` | [src/app.module.ts:40](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L40) | Unresolved import marker |
| 94 | `NEST-MOD-003` | [src/app.module.ts:44](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L44) | Unresolved import marker |
| 95 | `NEST-MOD-003` | [src/app.module.ts:94](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L94) | Unresolved import marker |
| 96 | `NEST-MOD-003` | [src/app.module.ts:130](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L130) | Unresolved import marker |
| 97 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:29](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.module.ts#L29) | Unresolved import marker |
| 98 | `NEST-MOD-003` | [src/modules/auth/auth.module.ts:30](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.module.ts#L30) | Unresolved import marker |
| 99 | `NEST-MOD-003` | [src/modules/card/card.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L16) | Unresolved import marker |
| 100 | `NEST-MOD-003` | [src/modules/card/card.module.ts:17](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L17) | Unresolved import marker |
| 101 | `NEST-MOD-003` | [src/modules/deck/deck.module.ts:12](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.module.ts#L12) | Unresolved import marker |
| 102 | `NEST-MOD-003` | [src/modules/ruling/ruling.module.ts:11](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L11) | Unresolved import marker |
| 103 | `NEST-MOD-003` | [src/modules/server-utils/server-utils.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/server-utils.module.ts#L16) | Unresolved import marker |
| 104 | `NEST-MOD-003` | [src/modules/server-utils/server-utils.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/server-utils.module.ts#L16) | Unresolved import marker |
| 105 | `NEST-MOD-003` | [src/modules/set/set.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/set/set.module.ts#L9) | Unresolved import marker |
| 106 | `NEST-MOD-003` | [src/modules/symbology/symbology.module.ts:7](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/symbology/symbology.module.ts#L7) | Unresolved import marker |
| 107 | `NEST-MOD-003` | [src/modules/user/user.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/user/user.module.ts#L9) | Unresolved import marker |
| 108 | `NEST-MOD-004` | [src/app.module.ts:40](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L40) | Unresolved collection entry |
| 109 | `NEST-MOD-004` | [src/app.module.ts:44](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L44) | Unresolved collection entry |
| 110 | `NEST-MOD-004` | [src/app.module.ts:94](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L94) | Unresolved collection entry |
| 111 | `NEST-MOD-004` | [src/app.module.ts:130](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L130) | Unresolved collection entry |
| 112 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:29](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.module.ts#L29) | Unresolved collection entry |
| 113 | `NEST-MOD-004` | [src/modules/auth/auth.module.ts:30](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.module.ts#L30) | Unresolved collection entry |
| 114 | `NEST-MOD-004` | [src/modules/card/card.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L16) | Unresolved collection entry |
| 115 | `NEST-MOD-004` | [src/modules/card/card.module.ts:17](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L17) | Unresolved collection entry |
| 116 | `NEST-MOD-004` | [src/modules/deck/deck.module.ts:12](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.module.ts#L12) | Unresolved collection entry |
| 117 | `NEST-MOD-004` | [src/modules/ruling/ruling.module.ts:11](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L11) | Unresolved collection entry |
| 118 | `NEST-MOD-004` | [src/modules/server-utils/server-utils.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/server-utils.module.ts#L16) | Unresolved collection entry |
| 119 | `NEST-MOD-004` | [src/modules/server-utils/server-utils.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/server-utils.module.ts#L16) | Unresolved collection entry |
| 120 | `NEST-MOD-004` | [src/modules/set/set.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/set/set.module.ts#L9) | Unresolved collection entry |
| 121 | `NEST-MOD-004` | [src/modules/symbology/symbology.module.ts:7](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/symbology/symbology.module.ts#L7) | Unresolved collection entry |
| 122 | `NEST-MOD-004` | [src/modules/user/user.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/user/user.module.ts#L9) | Unresolved collection entry |
| 123 | `NEST-MOD-005` | [src/app.module.ts:40](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L40) | Unresolved collection entry |
| 124 | `NEST-MOD-005` | [src/app.module.ts:44](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L44) | Unresolved collection entry |
| 125 | `NEST-MOD-005` | [src/app.module.ts:94](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L94) | Unresolved collection entry |
| 126 | `NEST-MOD-005` | [src/app.module.ts:130](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L130) | Unresolved collection entry |
| 127 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:29](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.module.ts#L29) | Unresolved collection entry |
| 128 | `NEST-MOD-005` | [src/modules/auth/auth.module.ts:30](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/auth/auth.module.ts#L30) | Unresolved collection entry |
| 129 | `NEST-MOD-005` | [src/modules/card/card.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L16) | Unresolved collection entry |
| 130 | `NEST-MOD-005` | [src/modules/card/card.module.ts:17](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L17) | Unresolved collection entry |
| 131 | `NEST-MOD-005` | [src/modules/deck/deck.module.ts:12](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/deck/deck.module.ts#L12) | Unresolved collection entry |
| 132 | `NEST-MOD-005` | [src/modules/ruling/ruling.module.ts:11](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L11) | Unresolved collection entry |
| 133 | `NEST-MOD-005` | [src/modules/server-utils/server-utils.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/server-utils.module.ts#L16) | Unresolved collection entry |
| 134 | `NEST-MOD-005` | [src/modules/server-utils/server-utils.module.ts:16](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/server-utils.module.ts#L16) | Unresolved collection entry |
| 135 | `NEST-MOD-005` | [src/modules/set/set.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/set/set.module.ts#L9) | Unresolved collection entry |
| 136 | `NEST-MOD-005` | [src/modules/symbology/symbology.module.ts:7](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/symbology/symbology.module.ts#L7) | Unresolved collection entry |
| 137 | `NEST-MOD-005` | [src/modules/user/user.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/user/user.module.ts#L9) | Unresolved collection entry |
| 138 | `NEST-MOD-006` | [src/app.module.ts:158](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L158) | Unresolved collection entry |
| 139 | `NEST-MOD-006` | [src/modules/card/card.module.ts:20](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L20) | Unresolved collection entry |
| 140 | `NEST-MOD-006` | [src/modules/ruling/ruling.module.ts:12](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L12) | Unresolved collection entry |
| 141 | `NEST-MOD-008` | [src/app.module.ts:172](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L172) | Unresolved collection entry |
| 142 | `NEST-MOD-008` | [src/modules/card/card.module.ts:21](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L21) | Unresolved collection entry |
| 143 | `NEST-MOD-008` | [src/modules/ruling/ruling.module.ts:13](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L13) | Unresolved collection entry |
| 144 | `NEST-MOD-008` | [src/modules/set/set.module.ts:11](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/set/set.module.ts#L11) | Unresolved collection entry |
| 145 | `NEST-MOD-008` | [src/modules/symbology/symbology.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/symbology/symbology.module.ts#L9) | Unresolved collection entry |
| 146 | `NEST-MOD-009` | [src/app.module.ts:172](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L172) | Unresolved local export token |
| 147 | `NEST-MOD-009` | [src/modules/card/card.module.ts:21](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L21) | Unresolved local export token |
| 148 | `NEST-MOD-009` | [src/modules/ruling/ruling.module.ts:13](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L13) | Unresolved local export token |
| 149 | `NEST-MOD-009` | [src/modules/set/set.module.ts:11](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/set/set.module.ts#L11) | Unresolved local export token |
| 150 | `NEST-MOD-009` | [src/modules/symbology/symbology.module.ts:9](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/symbology/symbology.module.ts#L9) | Unresolved local export token |
| 151 | `NEST-PRV-001` | [src/app.module.ts:158](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L158) | Unresolved registration token |
| 152 | `NEST-PRV-001` | [src/modules/card/card.module.ts:20](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/card/card.module.ts#L20) | Unresolved registration token |
| 153 | `NEST-PRV-001` | [src/modules/ruling/ruling.module.ts:12](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/ruling/ruling.module.ts#L12) | Unresolved registration token |
| 154 | `NEST-VALIDATE-002` | [src/app.module.ts:161](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/app.module.ts#L161) | Unresolved argument of @nestjs/common#ValidationPipe |
| 155 | `RXJS-006` | [src/modules/server-utils/services/db-update.service.ts:76](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/modules/server-utils/services/db-update.service.ts#L76) | Unresolved argument of rxjs#firstValueFrom |
| 156 | `SEQUELIZE-006` | [src/common/filters/find-options.ts:380](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/common/filters/find-options.ts#L380) | Unresolved argument of sequelize#literal |
| 157 | `SEQUELIZE-006` | [src/common/filters/find-options.ts:546](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/common/filters/find-options.ts#L546) | A condition decides whether sequelize#literal runs |
| 158 | `SEQUELIZE-006` | [src/common/filters/find-options.ts:562](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/common/filters/find-options.ts#L562) | A condition decides whether sequelize#literal runs |
| 159 | `SEQUELIZE-006` | [src/common/filters/find-options.ts:605](https://github.com/EskoSalaka/mtg-gql-api/blob/2286b61af41cd5fc35b17b3580f2b6d1a46b72e4/src/common/filters/find-options.ts#L605) | A condition decides whether sequelize#literal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.7.4 | 0 | 147 | 146 | 0 |
| `@nestjs/sequelize` | 12.0.1 | 0 | 32 | 0 | 0 |
| `@nestjs/graphql` | 14.2.2 | 0 | 28 | 3 | 0 |
| `sequelize` | 6.37.8 | 0 | 11 | 4 | 0 |
| `supertest` | 7.3.2 | 0 | 7 | 0 | 0 |
| `graphql` | 16.15.0 | 0 | 0 | 0 | 6 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 1 | 2 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 4 | 0 |
| `rxjs` | 7.8.2 | 0 | 3 | 1 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.7.4 | 0 | 1 | 0 | 0 |
| `@apollo/server` | 5.5.5 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **234** | **159** | **9** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 3 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 3 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 4 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 9 | 28 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 20 | 17 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 3 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 3 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 3 | 0 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 1 | 2 | 0 |
| [`NEST-GQL-002`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80) | 0 | 11 | 0 | 0 |
| [`NEST-GQL-003`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80) | 0 | 11 | 0 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 5 | 0 | 0 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 17 | 15 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 17 | 15 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 17 | 15 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 17 | 15 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 17 | 15 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 23 | 3 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 5 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 5 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 3 | 0 |
| [`NEST-SEQUELIZE-002`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L20-L28) | 0 | 16 | 0 | 0 |
| [`NEST-SEQUELIZE-003`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/sequelize.module.ts#L24-L35) | 0 | 16 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 1 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 3 | 1 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 0 | 11 | 4 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.5 (rules cover 6.x), `graphql` 16.15.0 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/terminus`, `axios`, `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@graphql-tools/utils`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@swc/cli`, `@swc/core`, `@types/express`, `@types/jest`, `@types/lodash`, `@types/node`, `@types/sequelize`, `@types/supertest`, `class-transformer`, `class-validator`, `cross-env`, `dataloader`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `graphql-depth-limit`, `graphql-fields-list`, `graphql-scalars`, `jest`, `lodash`, `nest-winston`, `pg-hstore`, `prettier`, `reflect-metadata`, `sequelize-typescript`, `source-map-support`, `sqlite3`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EskoSalaka/mtg-gql-api.git
cd mtg-gql-api
git checkout 2286b61af41cd5fc35b17b3580f2b6d1a46b72e4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
