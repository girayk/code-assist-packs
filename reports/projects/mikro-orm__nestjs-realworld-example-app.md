# mikro-orm/nestjs-realworld-example-app

The scan reported no problems. 51 of the 145 checks stayed open.

| | |
|---|---|
| Project | [mikro-orm/nestjs-realworld-example-app](https://github.com/mikro-orm/nestjs-realworld-example-app), "NestJS + MikroORM realworld API example (MySQL)" |
| Commit | [`7a35be8`](https://github.com/mikro-orm/nestjs-realworld-example-app/tree/7a35be881af7ad755ce317cd34e205328ebe1bcb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 44 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 145 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 84 | The code follows the rule |
| Open | 51 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10 | The rule does not concern this place or the installed version |
| **Total** | **145** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mikro-orm__nestjs-realworld-example-app.csv](mikro-orm__nestjs-realworld-example-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 25 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 10 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **51** | |

<details>
<summary>All 51 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [src/user/user.service.ts:109](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.service.ts#L109) | Unresolved argument of jsonwebtoken#default.sign |
| 2 | `JWT-003` | [src/user/auth.middleware.ts:21](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/auth.middleware.ts#L21) | Unresolved argument of jsonwebtoken#default.verify |
| 3 | `JWT-003` | [src/user/user.decorator.ts:17](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.decorator.ts#L17) | A condition decides whether jsonwebtoken#default.verify runs |
| 4 | `JWT-004` | [src/user/auth.middleware.ts:21](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/auth.middleware.ts#L21) | Unresolved argument of jsonwebtoken#default.verify |
| 5 | `JWT-004` | [src/user/user.decorator.ts:17](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.decorator.ts#L17) | A condition decides whether jsonwebtoken#default.verify runs |
| 6 | `JWT-009` | [src/user/user.decorator.ts:17](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.decorator.ts#L17) | A condition decides whether jsonwebtoken#default.verify runs |
| 7 | `JWT-010` | [src/user/user.decorator.ts:17](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.decorator.ts#L17) | A condition decides whether jsonwebtoken#default.verify runs |
| 8 | `JWT-013` | [src/user/user.decorator.ts:17](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.decorator.ts#L17) | A condition decides whether jsonwebtoken#default.verify runs |
| 9 | `JWT-014` | [src/user/user.decorator.ts:17](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.decorator.ts#L17) | A condition decides whether jsonwebtoken#default.verify runs |
| 10 | `JWT-016` | [src/user/user.decorator.ts:17](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.decorator.ts#L17) | A condition decides whether jsonwebtoken#default.verify runs |
| 11 | `JWT-017` | [src/user/user.decorator.ts:17](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.decorator.ts#L17) | A condition decides whether jsonwebtoken#default.verify runs |
| 12 | `MIKRO-012` | [src/user/auth.middleware.ts:22](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/auth.middleware.ts#L22) | Cannot verify @mikro-orm/mysql#EntityManager fields, exclude |
| 13 | `NEST-DI-006` | [src/app.module.ts:18](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/app.module.ts#L18) | Unsupported or implicit key |
| 14 | `NEST-DI-006` | [src/article/article.service.ts:16](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/article/article.service.ts#L16) | Unsupported or implicit key |
| 15 | `NEST-DI-006` | [src/article/article.service.ts:17](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/article/article.service.ts#L17) | Unsupported or implicit key |
| 16 | `NEST-DI-006` | [src/article/article.service.ts:19](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/article/article.service.ts#L19) | Unsupported or implicit key |
| 17 | `NEST-DI-006` | [src/article/article.service.ts:21](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/article/article.service.ts#L21) | Unsupported or implicit key |
| 18 | `NEST-DI-006` | [src/profile/profile.service.ts:10](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/profile/profile.service.ts#L10) | Unresolved registration path declaration:src/user/user.repository.ts#UserRepository |
| 19 | `NEST-DI-006` | [src/profile/profile.service.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/profile/profile.service.ts#L11) | Unsupported or implicit key |
| 20 | `NEST-DI-006` | [src/tag/tag.service.ts:10](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/tag/tag.service.ts#L10) | Unsupported or implicit key |
| 21 | `NEST-DI-006` | [src/user/user.service.ts:15](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.service.ts#L15) | Unresolved registration path declaration:src/user/user.repository.ts#UserRepository |
| 22 | `NEST-DI-006` | [src/user/user.service.ts:16](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.service.ts#L16) | Unsupported or implicit key |
| 23 | `NEST-DI-009` | [src/user/user.service.ts:16](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.service.ts#L16) | Unsupported or implicit key |
| 24 | `NEST-MIKRO-001` | [src/app.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/app.module.ts#L14) | Unresolved argument of @mikro-orm/nestjs#MikroOrmModule.forRoot |
| 25 | `NEST-MOD-001` | [src/app.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/app.module.ts#L14) | Unresolved import marker |
| 26 | `NEST-MOD-001` | [src/article/article.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/article/article.module.ts#L14) | Unresolved import marker |
| 27 | `NEST-MOD-001` | [src/profile/profile.module.ts:12](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/profile/profile.module.ts#L12) | Unresolved import marker |
| 28 | `NEST-MOD-001` | [src/tag/tag.module.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/tag/tag.module.ts#L11) | Unresolved import marker |
| 29 | `NEST-MOD-001` | [src/user/user.module.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.module.ts#L11) | Unresolved import marker |
| 30 | `NEST-MOD-002` | [src/app.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/app.module.ts#L14) | Unresolved import marker |
| 31 | `NEST-MOD-002` | [src/article/article.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/article/article.module.ts#L14) | Unresolved import marker |
| 32 | `NEST-MOD-002` | [src/profile/profile.module.ts:12](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/profile/profile.module.ts#L12) | Unresolved import marker |
| 33 | `NEST-MOD-002` | [src/tag/tag.module.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/tag/tag.module.ts#L11) | Unresolved import marker |
| 34 | `NEST-MOD-002` | [src/user/user.module.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.module.ts#L11) | Unresolved import marker |
| 35 | `NEST-MOD-003` | [src/app.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/app.module.ts#L14) | Unresolved import marker |
| 36 | `NEST-MOD-003` | [src/article/article.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/article/article.module.ts#L14) | Unresolved import marker |
| 37 | `NEST-MOD-003` | [src/profile/profile.module.ts:12](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/profile/profile.module.ts#L12) | Unresolved import marker |
| 38 | `NEST-MOD-003` | [src/tag/tag.module.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/tag/tag.module.ts#L11) | Unresolved import marker |
| 39 | `NEST-MOD-003` | [src/user/user.module.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.module.ts#L11) | Unresolved import marker |
| 40 | `NEST-MOD-004` | [src/app.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/app.module.ts#L14) | Unresolved collection entry |
| 41 | `NEST-MOD-004` | [src/article/article.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/article/article.module.ts#L14) | Unresolved collection entry |
| 42 | `NEST-MOD-004` | [src/profile/profile.module.ts:12](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/profile/profile.module.ts#L12) | Unresolved collection entry |
| 43 | `NEST-MOD-004` | [src/tag/tag.module.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/tag/tag.module.ts#L11) | Unresolved collection entry |
| 44 | `NEST-MOD-004` | [src/user/user.module.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.module.ts#L11) | Unresolved collection entry |
| 45 | `NEST-MOD-005` | [src/app.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/app.module.ts#L14) | Unresolved collection entry |
| 46 | `NEST-MOD-005` | [src/article/article.module.ts:14](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/article/article.module.ts#L14) | Unresolved collection entry |
| 47 | `NEST-MOD-005` | [src/profile/profile.module.ts:12](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/profile/profile.module.ts#L12) | Unresolved collection entry |
| 48 | `NEST-MOD-005` | [src/tag/tag.module.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/tag/tag.module.ts#L11) | Unresolved collection entry |
| 49 | `NEST-MOD-005` | [src/user/user.module.ts:11](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.module.ts#L11) | Unresolved collection entry |
| 50 | `NEST-PIPE-001` | [src/user/user.controller.ts:26](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.controller.ts#L26) | Unresolved callable member transform |
| 51 | `NEST-PIPE-001` | [src/user/user.controller.ts:37](https://github.com/mikro-orm/nestjs-realworld-example-app/blob/7a35be881af7ad755ce317cd34e205328ebe1bcb/src/user/user.controller.ts#L37) | Unresolved callable member transform |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.1 | 0 | 71 | 38 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 4 | 11 | 9 |
| `@mikro-orm/nestjs` | 7.0.2 | 0 | 5 | 1 | 0 |
| `@nestjs/testing` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@mikro-orm/core` | 7.1.11 | 0 | 0 | 1 | 0 |
| `@nestjs/cli` | 12.0.0 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.0.1 | 0 | 0 | 0 | 1 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 0 | 0 | 0 |
| `vitest` | 5.0.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **84** | **51** | **10** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 0 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 0 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 1 |
| [`MIKRO-012`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/EntityManager.ts#L3692-L3694) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 5 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 4 | 10 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 13 | 1 | 0 |
| [`NEST-MIKRO-001`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60) | 0 | 1 | 1 | 0 |
| [`NEST-MIKRO-002`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L83-L119) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 7 | 5 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 7 | 5 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 7 | 5 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 7 | 5 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 7 | 5 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 1 | 0 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 3 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `passport`, `rxjs`, `supertest`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/entity-generator`, `@mikro-orm/migrations`, `@mikro-orm/mysql`, `@mikro-orm/reflection`, `@mikro-orm/seeder`, `@mikro-orm/sql-highlighter`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@swc-node/register`, `@swc/core`, `@types/babel__core`, `@types/babel__preset-env`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/slug`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `atob`, `class-transformer`, `class-validator`, `crypto`, `crypto-js`, `deep-extend`, `extend`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `passport-jwt`, `reflect-metadata`, `slug`, `swagger-ui-express`, `typescript`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mikro-orm/nestjs-realworld-example-app.git
cd nestjs-realworld-example-app
git checkout 7a35be881af7ad755ce317cd34e205328ebe1bcb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
