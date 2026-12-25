# LuizGuimaraesz/nest-aws-terraform

The scan reported no problems. 37 of the 161 checks stayed open.

| | |
|---|---|
| Project | [LuizGuimaraesz/nest-aws-terraform](https://github.com/LuizGuimaraesz/nest-aws-terraform) |
| Commit | [`223f21d`](https://github.com/LuizGuimaraesz/nest-aws-terraform/tree/223f21d8163c188242f13b3b481c4e0f6a4c2b6c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 21 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 161 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 111 | The code follows the rule |
| Open | 37 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 13 | The rule does not concern this place or the installed version |
| **Total** | **161** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [LuizGuimaraesz__nest-aws-terraform.csv](LuizGuimaraesz__nest-aws-terraform.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 17 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 14 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 6 | Another function builds it. |
| **Total** | **37** | |

<details>
<summary>All 37 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [src/controller/auth.controller.ts:16](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/controller/auth.controller.ts#L16) | Unresolved registration path declaration:src/service/auth.service.ts#AuthService |
| 2 | `NEST-DI-006` | [src/controller/users.controller.ts:27](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/controller/users.controller.ts#L27) | Unresolved registration path declaration:src/service/user.service.ts#UsersService |
| 3 | `NEST-DI-006` | [src/repository/users.repository.ts:24](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/repository/users.repository.ts#L24) | Unsupported or implicit key |
| 4 | `NEST-DI-006` | [src/service/auth.service.ts:15](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/service/auth.service.ts#L15) | Unresolved registration path declaration:src/repository/users.repository.ts#UsersRepository |
| 5 | `NEST-DI-006` | [src/service/auth.service.ts:16](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/service/auth.service.ts#L16) | Unsupported or implicit key |
| 6 | `NEST-DI-006` | [src/service/user.service.ts:18](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/service/user.service.ts#L18) | Unresolved registration path declaration:src/repository/users.repository.ts#UsersRepository |
| 7 | `NEST-DI-006` | [src/shared/auth.guard.ts:11](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/shared/auth.guard.ts#L11) | Unsupported or implicit key |
| 8 | `NEST-DI-006` | [src/shared/auth.guard.ts:12](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/shared/auth.guard.ts#L12) | Unsupported or implicit key |
| 9 | `NEST-DI-009` | [src/shared/auth.guard.ts:11](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/shared/auth.guard.ts#L11) | Unsupported or implicit key |
| 10 | `NEST-DI-009` | [src/shared/auth.guard.ts:12](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/shared/auth.guard.ts#L12) | Unsupported or implicit key |
| 11 | `NEST-GLOBAL-001` | [src/app.module.ts:40](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L40) | Unresolved shared token |
| 12 | `NEST-GLOBAL-002` | [src/app.module.ts:40](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L40) | Unresolved shared token |
| 13 | `NEST-GLOBAL-003` | [src/app.module.ts:40](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L40) | Unresolved shared token |
| 14 | `NEST-JWT-001` | [src/service/auth.service.ts:37](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/service/auth.service.ts#L37) | Unresolved payload or options |
| 15 | `NEST-JWT-001` | [src/shared/auth.guard.spec.ts:30](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/shared/auth.guard.spec.ts#L30) | Unresolved payload or options |
| 16 | `NEST-JWT-001` | [test/auth.e2e-spec.ts:148](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/test/auth.e2e-spec.ts#L148) | Unresolved payload or options |
| 17 | `NEST-JWT-001` | [test/auth.e2e-spec.ts:165](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/test/auth.e2e-spec.ts#L165) | Unresolved payload or options |
| 18 | `NEST-JWT-001` | [test/auth.e2e-spec.ts:191](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/test/auth.e2e-spec.ts#L191) | Unresolved payload or options |
| 19 | `NEST-JWT-001` | [test/auth.e2e-spec.ts:202](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/test/auth.e2e-spec.ts#L202) | Unresolved payload or options |
| 20 | `NEST-MOD-001` | [src/app.module.ts:19](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L19) | Unresolved import marker |
| 21 | `NEST-MOD-001` | [src/app.module.ts:20](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L20) | Unresolved import marker |
| 22 | `NEST-MOD-001` | [src/app.module.ts:28](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L28) | Unresolved import marker |
| 23 | `NEST-MOD-002` | [src/app.module.ts:19](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L19) | Unresolved import marker |
| 24 | `NEST-MOD-002` | [src/app.module.ts:20](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L20) | Unresolved import marker |
| 25 | `NEST-MOD-002` | [src/app.module.ts:28](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L28) | Unresolved import marker |
| 26 | `NEST-MOD-003` | [src/app.module.ts:19](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L19) | Unresolved import marker |
| 27 | `NEST-MOD-003` | [src/app.module.ts:20](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L20) | Unresolved import marker |
| 28 | `NEST-MOD-003` | [src/app.module.ts:28](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L28) | Unresolved import marker |
| 29 | `NEST-MOD-004` | [src/app.module.ts:19](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L19) | Unresolved collection entry |
| 30 | `NEST-MOD-004` | [src/app.module.ts:20](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L20) | Unresolved collection entry |
| 31 | `NEST-MOD-004` | [src/app.module.ts:28](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L28) | Unresolved collection entry |
| 32 | `NEST-MOD-005` | [src/app.module.ts:19](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L19) | Unresolved collection entry |
| 33 | `NEST-MOD-005` | [src/app.module.ts:20](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L20) | Unresolved collection entry |
| 34 | `NEST-MOD-005` | [src/app.module.ts:28](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L28) | Unresolved collection entry |
| 35 | `NEST-PIPE-002` | [src/main.ts:12](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/main.ts#L12) | Unproven argument context |
| 36 | `NEST-PRV-001` | [src/app.module.ts:40](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/app.module.ts#L40) | Unresolved registration token |
| 37 | `NEST-REFLECTOR-001` | [src/shared/auth.guard.ts:16](https://github.com/LuizGuimaraesz/nest-aws-terraform/blob/223f21d8163c188242f13b3b481c4e0f6a4c2b6c/src/shared/auth.guard.ts#L16) | Unresolved argument of @nestjs/core#Reflector |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 84 | 0 | 0 |
| `@nestjs/core` | 12.1.3 | 0 | 19 | 31 | 5 |
| `@nestjs/jwt` | 12.0.3 | 0 | 3 | 6 | 7 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.8 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 12.1.3 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **111** | **37** | **13** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 3 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 8 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 6 | 2 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 1 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 1 | 1 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 6 | 0 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 1 | 0 | 7 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 3 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 5 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 14 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 42 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 14 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 14 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-dynamodb`, `@aws-sdk/util-dynamodb`, `@nestjs/common`, `@nestjs/mau`, `@nestjs/observe`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/bcrypt`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `bcrypt`, `class-transformer`, `class-validator`, `jest`, `oxlint`, `prettier`, `reflect-metadata`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/LuizGuimaraesz/nest-aws-terraform.git
cd nest-aws-terraform
git checkout 223f21d8163c188242f13b3b481c4e0f6a4c2b6c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
