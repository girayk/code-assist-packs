# nestjs/throttler

The scan reported no problems. 12 of the 95 checks stayed open.

| | |
|---|---|
| Project | [nestjs/throttler](https://github.com/nestjs/throttler), "A Rate-Limiting module for NestJS to work on Express, Fastify, Websockets, Socket.IO, and GraphQL, all rolled up into a simple package." |
| Commit | [`056c698`](https://github.com/nestjs/throttler/tree/056c698ff80d44d7d526150d7ba011c8954df965) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 41 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 95 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 77 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **95** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nestjs__throttler.csv](nestjs__throttler.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/throttler.guard.ts:41](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L41) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [src/throttler.guard.ts:42](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L42) | Unsupported or implicit key |
| 3 | `NEST-DI-006` | [src/throttler.guard.ts:43](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L43) | Unsupported or implicit key |
| 4 | `NEST-DI-009` | [src/throttler.guard.ts:41](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L41) | Unsupported or implicit key |
| 5 | `NEST-DI-009` | [src/throttler.guard.ts:42](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L42) | Unsupported or implicit key |
| 6 | `NEST-DI-009` | [src/throttler.guard.ts:43](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L43) | Unsupported or implicit key |
| 7 | `NEST-REFLECTOR-001` | [src/throttler.guard.ts:100](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L100) | Unresolved argument of @nestjs/core#Reflector |
| 8 | `NEST-REFLECTOR-001` | [src/throttler.guard.ts:111](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L111) | Unresolved argument of @nestjs/core#Reflector |
| 9 | `NEST-REFLECTOR-001` | [src/throttler.guard.ts:115](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L115) | Unresolved argument of @nestjs/core#Reflector |
| 10 | `NEST-REFLECTOR-001` | [src/throttler.guard.ts:119](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L119) | Unresolved argument of @nestjs/core#Reflector |
| 11 | `NEST-REFLECTOR-001` | [src/throttler.guard.ts:123](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L123) | Unresolved argument of @nestjs/core#Reflector |
| 12 | `NEST-REFLECTOR-001` | [src/throttler.guard.ts:128](https://github.com/nestjs/throttler/blob/056c698ff80d44d7d526150d7ba011c8954df965/src/throttler.guard.ts#L128) | Unresolved argument of @nestjs/core#Reflector |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.0.4 | 0 | 36 | 12 | 5 |
| `vitest` | 5.1.2 | 0 | 22 | 0 | 0 |
| `@nestjs/testing` | 12.0.4 | 0 | 14 | 0 | 0 |
| `@apollo/server` | 5.5.4 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 12.0.3 | 0 | 1 | 0 | 0 |
| `graphql` | 17.1.0 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 1 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.1 | 0 | 1 | 0 | 0 |
| `@nestjs/graphql` | 14.2.1 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/websockets` | 12.0.4 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **77** | **12** | **6** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`APOLLO-001`](https://github.com/apollographql/apollo-server/blob/e0f069fb47dfdcfd440bee63bbc97011b788f6d4/packages/server/package.json#L83-L85) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 4 | 3 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 4 | 3 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 0 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 0 | 1 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 0 | 1 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 0 | 1 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 2 | 0 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 3 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 6 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 14 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 16 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 5.5.4 (rules cover 6.x).
- **No matching code.** The rules for `@nestjs/graphql`, `@nestjs/platform-fastify`, `@nestjs/websockets`, `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@changesets/cli`, `@commitlint/cli`, `@commitlint/config-angular`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@semantic-release/git`, `@types/express`, `@types/express-serve-static-core`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `conventional-changelog-cli`, `cz-conventional-changelog`, `graphql-tools`, `husky`, `lint-staged`, `nodemon`, `oxlint`, `pactum`, `pinst`, `prettier`, `reflect-metadata`, `rimraf`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nestjs/throttler.git
cd throttler
git checkout 056c698ff80d44d7d526150d7ba011c8954df965
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
