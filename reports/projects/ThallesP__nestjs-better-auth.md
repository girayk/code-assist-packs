# ThallesP/nestjs-better-auth

The scan reported no problems. 7 of the 827 checks stayed open.

| | |
|---|---|
| Project | [ThallesP/nestjs-better-auth](https://github.com/ThallesP/nestjs-better-auth), "Better Auth for NestJS" |
| Commit | [`c718888`](https://github.com/ThallesP/nestjs-better-auth/tree/c7188884ce804d0030e2d57ffe8f754527c2641a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 55 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 827 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 800 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 20 | The rule does not concern this place or the installed version |
| **Total** | **827** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ThallesP__nestjs-better-auth.csv](ThallesP__nestjs-better-auth.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 7 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [tests/shared/test-utils.ts:29](https://github.com/ThallesP/nestjs-better-auth/blob/c7188884ce804d0030e2d57ffe8f754527c2641a/tests/shared/test-utils.ts#L29) | Cannot verify better-auth#betterAuth secret |
| 2 | `BETTER-AUTH-005` | [tests/shared/test-utils.ts:29](https://github.com/ThallesP/nestjs-better-auth/blob/c7188884ce804d0030e2d57ffe8f754527c2641a/tests/shared/test-utils.ts#L29) | Cannot verify better-auth#betterAuth secrets |
| 3 | `NEST-GQL-005` | [tests/shared/test-utils.ts:76](https://github.com/ThallesP/nestjs-better-auth/blob/c7188884ce804d0030e2d57ffe8f754527c2641a/tests/shared/test-utils.ts#L76) | Unresolved argument of @nestjs/graphql#GraphQLModule.forRoot |
| 4 | `NEST-REFLECTOR-001` | [src/auth-guard.ts:108](https://github.com/ThallesP/nestjs-better-auth/blob/c7188884ce804d0030e2d57ffe8f754527c2641a/src/auth-guard.ts#L108) | Unresolved argument of @nestjs/core#Reflector |
| 5 | `NEST-REFLECTOR-002` | [src/auth-guard.ts:97](https://github.com/ThallesP/nestjs-better-auth/blob/c7188884ce804d0030e2d57ffe8f754527c2641a/src/auth-guard.ts#L97) | Unresolved argument of @nestjs/core#Reflector |
| 6 | `NEST-REFLECTOR-002` | [src/auth-guard.ts:98](https://github.com/ThallesP/nestjs-better-auth/blob/c7188884ce804d0030e2d57ffe8f754527c2641a/src/auth-guard.ts#L98) | Unresolved argument of @nestjs/core#Reflector |
| 7 | `NEST-REFLECTOR-002` | [src/auth-guard.ts:103](https://github.com/ThallesP/nestjs-better-auth/blob/c7188884ce804d0030e2d57ffe8f754527c2641a/src/auth-guard.ts#L103) | Unresolved argument of @nestjs/core#Reflector |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.2.2 | 0 | 751 | 0 | 0 |
| `better-auth` | 1.7.30 | 0 | 25 | 2 | 12 |
| `@nestjs/testing` | 12.6.3 | 0 | 12 | 0 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 8 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 2 | 4 | 0 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 5 |
| `@nestjs/graphql` | 14.2.2 | 0 | 1 | 1 | 0 |
| `@apollo/server` | 5.4.0 | 0 | 0 | 0 | 1 |
| `graphql` | 16.13.1 | 0 | 0 | 0 | 1 |
| `hono` | 4.11.4 | 0 | 0 | 0 | 1 |
| `socket.io` | 4.8.3 | 0 | 1 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `fastify` | 5.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **800** | **7** | **20** |

<details>
<summary>Results by rule (26 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 13 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 12 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 12 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 1 | 0 | 0 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 3 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 12 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 3 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 3 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 105 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 405 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 105 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 135 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 3 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.4.0 (rules cover 6.x), `graphql` 16.13.1 (rules cover 17.x), `hono` 4.11.4 (rules cover 5.x), `vitest` 3.2.4 (rules cover 5.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `fastify` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/cli`, `@nestjs/core`, `@nestjs/platform-fastify`, `better-auth`, `rxjs`, so their rules did not run.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@as-integrations/express5`, `@as-integrations/fastify`, `@better-auth/api-key`, `@biomejs/biome`, `@faker-js/faker`, `@fastify/cors`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-node`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@swc/cli`, `@swc/core`, `@tsconfig/node22`, `@types/bun`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `reflect-metadata`, `socket.io-client`, `typescript`, `unbuild`, `unplugin-swc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ThallesP/nestjs-better-auth.git
cd nestjs-better-auth
git checkout c7188884ce804d0030e2d57ffe8f754527c2641a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
