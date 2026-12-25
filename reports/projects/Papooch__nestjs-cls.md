# Papooch/nestjs-cls

The scan reported no problems. 85 of the 450 checks stayed open.

| | |
|---|---|
| Project | [Papooch/nestjs-cls](https://github.com/Papooch/nestjs-cls), "A continuation-local storage module compatible with NestJS's dependency injection." |
| Commit | [`b1680be`](https://github.com/Papooch/nestjs-cls/tree/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 154 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 450 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 302 | The code follows the rule |
| Open | 85 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 63 | The rule does not concern this place or the installed version |
| **Total** | **450** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Papooch__nestjs-cls.csv](Papooch__nestjs-cls.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 42 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 25 | Another function builds it. |
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **85** | |

<details>
<summary>All 85 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `MONGOOSE-005` | [packages/transactional-adapters/transactional-adapter-mongoose/test/transactional-adapter-mongoose.spec.ts:103](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/transactional-adapters/transactional-adapter-mongoose/test/transactional-adapter-mongoose.spec.ts#L103) | Unresolved argument of mongoose#default.connect |
| 2 | `MONGOOSE-012` | [packages/transactional-adapters/transactional-adapter-mongoose/test/transactional-adapter-mongoose.spec.ts:103](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/transactional-adapters/transactional-adapter-mongoose/test/transactional-adapter-mongoose.spec.ts#L103) | Unresolved argument of mongoose#default.connect |
| 3 | `NEST-DI-006` | [packages/core/test/gql/item/item.resolver.ts:17](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/item/item.resolver.ts#L17) | Unresolved registration path declaration:packages/core/src/lib/cls.service.ts#ClsService |
| 4 | `NEST-DI-006` | [packages/core/test/gql/item/item.resolver.ts:17](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/item/item.resolver.ts#L17) | Unresolved registration path declaration:packages/core/src/lib/cls.service.ts#ClsService |
| 5 | `NEST-DI-006` | [packages/core/test/gql/item/item.service.ts:7](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/item/item.service.ts#L7) | Unresolved registration path declaration:packages/core/src/lib/cls.service.ts#ClsService |
| 6 | `NEST-DI-006` | [packages/core/test/gql/item/item.service.ts:7](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/item/item.service.ts#L7) | Unresolved registration path declaration:packages/core/src/lib/cls.service.ts#ClsService |
| 7 | `NEST-DI-006` | [packages/core/test/rest/http.app.ts:17](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/rest/http.app.ts#L17) | Unresolved registration path declaration:packages/core/src/lib/cls.service.ts#ClsService |
| 8 | `NEST-DI-006` | [packages/core/test/rest/http.app.ts:37](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/rest/http.app.ts#L37) | Unresolved registration path declaration:packages/core/src/lib/cls.service.ts#ClsService |
| 9 | `NEST-FILTER-001` | [packages/core/test/gql/item/item.resolver.ts:11](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/item/item.resolver.ts#L11) | Unproven argument context |
| 10 | `NEST-FILTER-001` | [packages/core/test/websockets/websockets.app.ts:32](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/websockets/websockets.app.ts#L32) | Unproven argument context |
| 11 | `NEST-GLOBAL-001` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved shared token |
| 12 | `NEST-GLOBAL-001` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved shared token |
| 13 | `NEST-GLOBAL-001` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved shared token |
| 14 | `NEST-GLOBAL-002` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved shared token |
| 15 | `NEST-GLOBAL-002` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved shared token |
| 16 | `NEST-GLOBAL-002` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved shared token |
| 17 | `NEST-GLOBAL-003` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved shared token |
| 18 | `NEST-GLOBAL-003` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved shared token |
| 19 | `NEST-GLOBAL-003` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved shared token |
| 20 | `NEST-GQL-005` | [packages/core/test/gql/gql-apollo.spec.ts:18](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/gql-apollo.spec.ts#L18) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 21 | `NEST-GQL-005` | [packages/core/test/gql/gql-apollo.spec.ts:56](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/gql-apollo.spec.ts#L56) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 22 | `NEST-GQL-005` | [packages/core/test/gql/gql-apollo.spec.ts:95](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/gql-apollo.spec.ts#L95) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 23 | `NEST-GQL-005` | [packages/core/test/gql/gql-mercurius.spec.ts:22](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/gql-mercurius.spec.ts#L22) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 24 | `NEST-GQL-005` | [packages/core/test/gql/gql-mercurius.spec.ts:62](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/gql-mercurius.spec.ts#L62) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 25 | `NEST-GQL-005` | [packages/core/test/gql/gql-mercurius.spec.ts:103](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/gql-mercurius.spec.ts#L103) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 26 | `NEST-GQL-005` | [packages/core/test/gql/main-apollo.ts:12](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-apollo.ts#L12) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 27 | `NEST-GQL-005` | [packages/core/test/gql/main-mercurius.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-mercurius.ts#L15) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 28 | `NEST-GUARD-001` | [packages/core/test/websockets/ws.spec.ts:22](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/websockets/ws.spec.ts#L22) | Unproven argument context |
| 29 | `NEST-INT-001` | [packages/core/test/websockets/ws.spec.ts:18](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/websockets/ws.spec.ts#L18) | Unproven argument context |
| 30 | `NEST-MOD-001` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved import marker |
| 31 | `NEST-MOD-001` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved import marker |
| 32 | `NEST-MOD-001` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved import marker |
| 33 | `NEST-MOD-001` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved import marker |
| 34 | `NEST-MOD-001` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved import marker |
| 35 | `NEST-MOD-001` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved import marker |
| 36 | `NEST-MOD-001` | [packages/core/test/gql/main-apollo.ts:12](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-apollo.ts#L12) | Unresolved import marker |
| 37 | `NEST-MOD-001` | [packages/core/test/gql/main-mercurius.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-mercurius.ts#L15) | Unresolved import marker |
| 38 | `NEST-MOD-002` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved import marker |
| 39 | `NEST-MOD-002` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved import marker |
| 40 | `NEST-MOD-002` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved import marker |
| 41 | `NEST-MOD-002` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved import marker |
| 42 | `NEST-MOD-002` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved import marker |
| 43 | `NEST-MOD-002` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved import marker |
| 44 | `NEST-MOD-002` | [packages/core/test/gql/main-apollo.ts:12](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-apollo.ts#L12) | Unresolved import marker |
| 45 | `NEST-MOD-002` | [packages/core/test/gql/main-mercurius.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-mercurius.ts#L15) | Unresolved import marker |
| 46 | `NEST-MOD-003` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved import marker |
| 47 | `NEST-MOD-003` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved import marker |
| 48 | `NEST-MOD-003` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved import marker |
| 49 | `NEST-MOD-003` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved import marker |
| 50 | `NEST-MOD-003` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved import marker |
| 51 | `NEST-MOD-003` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved import marker |
| 52 | `NEST-MOD-003` | [packages/core/test/gql/main-apollo.ts:12](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-apollo.ts#L12) | Unresolved import marker |
| 53 | `NEST-MOD-003` | [packages/core/test/gql/main-mercurius.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-mercurius.ts#L15) | Unresolved import marker |
| 54 | `NEST-MOD-004` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved collection entry |
| 55 | `NEST-MOD-004` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved collection entry |
| 56 | `NEST-MOD-004` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved collection entry |
| 57 | `NEST-MOD-004` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved collection entry |
| 58 | `NEST-MOD-004` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved collection entry |
| 59 | `NEST-MOD-004` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved collection entry |
| 60 | `NEST-MOD-004` | [packages/core/test/gql/main-apollo.ts:12](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-apollo.ts#L12) | Unresolved collection entry |
| 61 | `NEST-MOD-004` | [packages/core/test/gql/main-mercurius.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-mercurius.ts#L15) | Unresolved collection entry |
| 62 | `NEST-MOD-005` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved collection entry |
| 63 | `NEST-MOD-005` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved collection entry |
| 64 | `NEST-MOD-005` | [packages/core/src/lib/cls-module/cls.module.ts:28](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L28) | Unresolved collection entry |
| 65 | `NEST-MOD-005` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved collection entry |
| 66 | `NEST-MOD-005` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved collection entry |
| 67 | `NEST-MOD-005` | [packages/core/src/lib/cls-module/cls.module.ts:29](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls.module.ts#L29) | Unresolved collection entry |
| 68 | `NEST-MOD-005` | [packages/core/test/gql/main-apollo.ts:12](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-apollo.ts#L12) | Unresolved collection entry |
| 69 | `NEST-MOD-005` | [packages/core/test/gql/main-mercurius.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/gql/main-mercurius.ts#L15) | Unresolved collection entry |
| 70 | `NEST-MOD-006` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved collection entry |
| 71 | `NEST-MOD-006` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved collection entry |
| 72 | `NEST-MOD-006` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved collection entry |
| 73 | `NEST-MOD-008` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved collection entry |
| 74 | `NEST-MOD-008` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved collection entry |
| 75 | `NEST-MOD-008` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved collection entry |
| 76 | `NEST-MOD-009` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved local export token |
| 77 | `NEST-MOD-009` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved local export token |
| 78 | `NEST-MOD-009` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved local export token |
| 79 | `NEST-PRV-001` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved registration token |
| 80 | `NEST-PRV-001` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved registration token |
| 81 | `NEST-PRV-001` | [packages/core/src/lib/cls-module/cls-common.module.ts:15](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/src/lib/cls-module/cls-common.module.ts#L15) | Unresolved registration token |
| 82 | `NEST-WS-004` | [packages/core/test/websockets/ws.spec.ts:17](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/websockets/ws.spec.ts#L17) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 83 | `NEST-WS-004` | [packages/core/test/websockets/ws.spec.ts:21](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/websockets/ws.spec.ts#L21) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 84 | `NEST-WS-005` | [packages/core/test/websockets/ws.spec.ts:17](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/websockets/ws.spec.ts#L17) | Cannot verify @nestjs/websockets#WebSocketGateway port |
| 85 | `NEST-WS-005` | [packages/core/test/websockets/ws.spec.ts:21](https://github.com/Papooch/nestjs-cls/blob/b1680be34d4fd5941d50f0f9bb3f215a4f2229f6/packages/core/test/websockets/ws.spec.ts#L21) | Cannot verify @nestjs/websockets#WebSocketGateway port |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 84 | 71 | 9 |
| `supertest` | 7.2.2 | 0 | 99 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 67 | 0 | 0 |
| `kysely` | 0.30.0-beta.2 | 0 | 0 | 0 | 38 |
| `mongoose` | 9.13.1 | 0 | 19 | 2 | 0 |
| `drizzle-orm` | 0.45.2 | 0 | 18 | 0 | 0 |
| `@prisma/client` | 8.1.0-dev.7 | 0 | 0 | 0 | 15 |
| `@nestjs/graphql` | 14.2.2 | 0 | 1 | 8 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 4 | 4 | 0 |
| `graphql` | 17.0.2 | 0 | 5 | 0 | 0 |
| `typeorm` | 1.1.1 | 0 | 3 | 0 | 0 |
| `pg` | 8.23.0 | 0 | 2 | 0 | 0 |
| `@apollo/server` | 5.5.2 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `react` | 19.3.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **302** | **85** | **63** |

<details>
<summary>Results by rule (62 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 6 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 2 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 0 | 0 | 1 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 0 | 0 | 1 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 0 | 0 | 36 |
| [`MONGOOSE-001`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/package.json#L121-L123) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 5 | 0 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 4 | 0 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 9 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 3 | 6 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 9 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 1 | 2 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 3 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 3 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 3 | 0 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 8 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 4 | 1 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 7 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 5 | 8 | 3 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 5 | 8 | 3 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 5 | 8 | 3 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 8 | 8 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 8 | 8 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 3 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 6 | 3 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 3 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 10 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 3 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 67 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 2 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 2 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 2 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 15 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 45 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 15 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 23 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 1 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.2 (rules cover 6.x), `@prisma/client` 8.1.0-dev.7 (rules cover 7.x), `kysely` 0.30.0-beta.2 (rules cover 0.x).
- **No matching code.** The rules for `@nestjs/cli`, `@nestjs/platform-fastify`, `react`, `react-dom`, `rxjs` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 58 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@docusaurus/core`, `@docusaurus/module-type-aliases`, `@docusaurus/preset-classic`, `@goldstack/utils-typescript-references`, `@mdx-js/react`, `@monoweave/cli`, `@monoweave/plugin-github`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/common10`, `@nestjs/core10`, `@nestjs/mercurius`, `@nestjs/platform-express`, `@nestjs/platform-express10`, `@nestjs/platform-fastify10`, `@nestjs/platform-node`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@nestjs/testing10`, `@prisma/adapter-pg`, `@tophat/conventional-changelog-config`, `@tsconfig/docusaurus`, `@types/better-sqlite3`, `@types/express`, `@types/jest`, `@types/node`, `@types/pg`, `@types/supertest`, `@types/ws`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `better-sqlite3`, `clsx`, `dependency-cruiser`, `docusaurus-lunr-search`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `jest`, `knex`, `mercurius`, `mongodb`, `mongodb-memory-server`, `pg-promise`, `prettier`, `prism-react-renderer`, `prisma`, `reflect-metadata`, `rimraf`, `sqlite3`, `superwstest`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Papooch/nestjs-cls.git
cd nestjs-cls
git checkout b1680be34d4fd5941d50f0f9bb3f215a4f2229f6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
