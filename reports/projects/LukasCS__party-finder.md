# LukasCS/party-finder

The scan reported no problems. 22 of the 199 checks stayed open.

| | |
|---|---|
| Project | [LukasCS/party-finder](https://github.com/LukasCS/party-finder), "A NestJS backend for forming game groups: lobbies with role slots, a ready check, a live list over WebSockets." |
| Commit | [`4f829aa`](https://github.com/LukasCS/party-finder/tree/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 25 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 199 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 175 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **199** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LukasCS__party-finder.csv](LukasCS__party-finder.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/players/players.service.ts:18](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/players/players.service.ts#L18) | Unsupported or implicit key |
| 2 | `NEST-GLOBAL-001` | [src/app.module.ts:25](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L25) | Unresolved shared registration |
| 3 | `NEST-GLOBAL-002` | [src/app.module.ts:25](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L25) | Unresolved shared registration |
| 4 | `NEST-GLOBAL-003` | [src/app.module.ts:25](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L25) | Unresolved shared registration |
| 5 | `NEST-JWT-006` | [src/players/players.module.ts:12](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/players/players.module.ts#L12) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 6 | `NEST-MOD-001` | [src/app.module.ts:20](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L20) | Unresolved import marker |
| 7 | `NEST-MOD-001` | [src/app.module.ts:21](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L21) | Unresolved import marker |
| 8 | `NEST-MOD-001` | [src/players/players.module.ts:12](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/players/players.module.ts#L12) | Unresolved import marker |
| 9 | `NEST-MOD-002` | [src/app.module.ts:20](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L20) | Unresolved import marker |
| 10 | `NEST-MOD-002` | [src/app.module.ts:21](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L21) | Unresolved import marker |
| 11 | `NEST-MOD-002` | [src/players/players.module.ts:12](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/players/players.module.ts#L12) | Unresolved import marker |
| 12 | `NEST-MOD-003` | [src/app.module.ts:20](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L20) | Unresolved import marker |
| 13 | `NEST-MOD-003` | [src/app.module.ts:21](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L21) | Unresolved import marker |
| 14 | `NEST-MOD-003` | [src/players/players.module.ts:12](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/players/players.module.ts#L12) | Unresolved import marker |
| 15 | `NEST-MOD-004` | [src/app.module.ts:20](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L20) | Unresolved collection entry |
| 16 | `NEST-MOD-004` | [src/app.module.ts:21](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L21) | Unresolved collection entry |
| 17 | `NEST-MOD-004` | [src/players/players.module.ts:12](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/players/players.module.ts#L12) | Unresolved collection entry |
| 18 | `NEST-MOD-005` | [src/app.module.ts:20](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L20) | Unresolved collection entry |
| 19 | `NEST-MOD-005` | [src/app.module.ts:21](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L21) | Unresolved collection entry |
| 20 | `NEST-MOD-005` | [src/players/players.module.ts:12](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/players/players.module.ts#L12) | Unresolved collection entry |
| 21 | `NEST-PRV-001` | [src/app.module.ts:25](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L25) | Unresolved registration strategy |
| 22 | `NEST-STATIC-002` | [src/app.module.ts:21](https://github.com/LukasCS/party-finder/blob/4f829aa9d6ee1dcbe5a0549cde4e27db355acac1/src/app.module.ts#L21) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 82 | 20 | 0 |
| `supertest` | 7.3.2 | 0 | 62 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 18 | 0 | 0 |
| `@nestjs/websockets` | 12.6.3 | 0 | 6 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 3 | 1 | 1 |
| `@nestjs/throttler` | 6.8.0 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 12.6.3 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **175** | **22** | **2** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 3 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 7 | 1 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 8 | 0 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 10 | 0 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 2 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 7 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 7 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 7 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 7 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 7 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 8 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 3 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 4 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 2 | 1 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 1 | 0 | 0 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 1 | 0 | 0 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 35 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 15 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 11 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 9 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `rxjs`, `socket.io`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@types/express`, `@types/node`, `@types/supertest`, `@vitest/coverage-v8`, `oxlint`, `oxlint-tsgolint`, `prettier`, `reflect-metadata`, `socket.io-client`, `source-map-support`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LukasCS/party-finder.git
cd party-finder
git checkout 4f829aa9d6ee1dcbe5a0549cde4e27db355acac1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
