# Lokicoule/nestjs-cognito

The scan reported no problems. 16 of the 52 checks stayed open.

| | |
|---|---|
| Project | [Lokicoule/nestjs-cognito](https://github.com/Lokicoule/nestjs-cognito), "Nest - Cognito Monorepo" |
| Commit | [`273a5ea`](https://github.com/Lokicoule/nestjs-cognito/tree/273a5eae3bd2d828470ae572a156a4f1d71d3373) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 225 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 52 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **52** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Lokicoule__nestjs-cognito.csv](Lokicoule__nestjs-cognito.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-002` | [packages/testing/lib/cognito-mock.service.ts:75](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/testing/lib/cognito-mock.service.ts#L75) | Unresolved argument of jsonwebtoken#sign |
| 2 | `JWT-003` | [packages/testing/lib/cognito-mock.service.ts:67](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/testing/lib/cognito-mock.service.ts#L67) | Unresolved argument of jsonwebtoken#verify |
| 3 | `JWT-004` | [packages/testing/lib/cognito-mock.service.ts:67](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/testing/lib/cognito-mock.service.ts#L67) | Unresolved argument of jsonwebtoken#verify |
| 4 | `NEST-FILTER-001` | [packages/auth/tests/transports.e2e.spec.ts:60](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/auth/tests/transports.e2e.spec.ts#L60) | Unproven argument context |
| 5 | `NEST-FILTER-001` | [packages/auth/tests/transports.e2e.spec.ts:70](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/auth/tests/transports.e2e.spec.ts#L70) | Unproven argument context |
| 6 | `NEST-GQL-005` | [packages/graphql/tests/app.module.ts:11](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/graphql/tests/app.module.ts#L11) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 7 | `NEST-GQL-005` | [packages/graphql/tests/global-guard.e2e.spec.ts:53](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/graphql/tests/global-guard.e2e.spec.ts#L53) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 8 | `NEST-GQL-005` | [packages/graphql/tests/global-guard.e2e.spec.ts:115](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/graphql/tests/global-guard.e2e.spec.ts#L115) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 9 | `NEST-GQL-005` | [packages/graphql/tests/subscriptions.e2e.spec.ts:36](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/graphql/tests/subscriptions.e2e.spec.ts#L36) | Unresolved condition argument of @nestjs/graphql#GraphQLModule.forRoot |
| 10 | `NEST-GUARD-001` | [packages/auth/tests/dolphin/dolphin.controller.ts:7](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/auth/tests/dolphin/dolphin.controller.ts#L7) | Unresolved callable member canActivate |
| 11 | `NEST-GUARD-001` | [packages/auth/tests/dolphin/dolphin.controller.ts:15](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/auth/tests/dolphin/dolphin.controller.ts#L15) | Unresolved callable member canActivate |
| 12 | `NEST-JWT-006` | [packages/auth/tests/app.module.ts:7](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/auth/tests/app.module.ts#L7) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 13 | `NEST-JWT-006` | [packages/graphql/tests/app.module.ts:18](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/graphql/tests/app.module.ts#L18) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 14 | `NEST-REFLECTOR-001` | [packages/auth/lib/abstract.guard.ts:84](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/auth/lib/abstract.guard.ts#L84) | Unresolved argument of @nestjs/core#Reflector |
| 15 | `NEST-REFLECTOR-002` | [packages/auth/lib/abstract.guard.ts:153](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/auth/lib/abstract.guard.ts#L153) | Unresolved argument of @nestjs/core#Reflector |
| 16 | `NEST-REFLECTOR-002` | [packages/auth/lib/abstract.guard.ts:157](https://github.com/Lokicoule/nestjs-cognito/blob/273a5eae3bd2d828470ae572a156a4f1d71d3373/packages/auth/lib/abstract.guard.ts#L157) | Unresolved argument of @nestjs/core#Reflector |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.3 | 0 | 9 | 3 | 5 |
| `@nestjs/testing` | 12.1.3 | 0 | 11 | 0 | 0 |
| `@nestjs/core` | 12.1.3 | 0 | 1 | 7 | 0 |
| `@nestjs/graphql` | 14.0.3 | 0 | 0 | 4 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 2 | 0 |
| `@nestjs/websockets` | 12.1.3 | 0 | 4 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 3 | 0 | 0 |
| `@apollo/server` | 5.5.1 | 0 | 0 | 0 | 1 |
| `@nestjs/config` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.1.3 | 0 | 0 | 0 | 0 |
| `graphql` | 16.14.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **30** | **16** | **6** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 1 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 2 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 4 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 2 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 2 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 11 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 1 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 2 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.1 (rules cover 6.x), `graphql` 16.14.2 (rules cover 17.x).
- **No matching code.** The rules for `@nestjs/config`, `@nestjs/microservices`, `@nestjs/platform-fastify` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@apollo/server`, `@nestjs/cli`, `@nestjs/core`, `@nestjs/graphql`, `@nestjs/microservices`, `@nestjs/testing`, `@nestjs/websockets`, `graphql`, `next`, `react`, `react-dom`, `rxjs`, `tailwindcss`, `zustand`, so their rules did not run.
- **No rule pack.** 75 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@algolia/autocomplete-core`, `@as-integrations/express5`, `@aws-sdk/client-cognito-identity-provider`, `@changesets/cli`, `@commitlint/cli`, `@commitlint/config-angular`, `@fastify/cookie`, `@golevelup/ts-jest`, `@headlessui/react`, `@headlessui/tailwindcss`, `@heroicons/react`, `@mdx-js/loader`, `@mdx-js/react`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@next/mdx`, `@next/third-parties`, `@sindresorhus/slugify`, `@tailwindcss/typography`, `@types/express`, `@types/jest`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-highlight-words`, `@types/ws`, `acorn`, `autoprefixer`, `aws-jwt-verify`, `clsx`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `fast-glob`, `flexsearch`, `framer-motion`, `globals`, `graphql-ws`, `jest`, `lint-staged`, `mdast-util-to-string`, `mdx-annotations`, `mdx-mermaid`, `mermaid`, `next-themes`, `pactum`, `prettier`, `prettier-plugin-tailwindcss`, `puppeteer`, `react-highlight-words`, `react-icons`, `reflect-metadata`, `remark`, `remark-gfm`, `remark-mdx`, `rimraf`, `sharp`, `shiki`, `simple-functional-loader`, `socket.io-client`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tslib`, `typescript`, `typescript-eslint`, `unist-util-filter`, `unist-util-visit`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Lokicoule/nestjs-cognito.git
cd nestjs-cognito
git checkout 273a5eae3bd2d828470ae572a156a4f1d71d3373
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
