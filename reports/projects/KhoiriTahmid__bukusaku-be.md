# KhoiriTahmid/bukusaku-be

The scan reported no problems. 6 of the 200 checks stayed open.

| | |
|---|---|
| Project | [KhoiriTahmid/bukusaku-be](https://github.com/KhoiriTahmid/bukusaku-be) |
| Commit | [`02c7395`](https://github.com/KhoiriTahmid/bukusaku-be/tree/02c7395ef50718e25034289c6d813a8642cbd321) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 44 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 200 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 17 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 177 | The rule does not concern this place or the installed version |
| **Total** | **200** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KhoiriTahmid__bukusaku-be.csv](KhoiriTahmid__bukusaku-be.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-JWT-001` | [src/modules/authentication/authentication.service.ts:35](https://github.com/KhoiriTahmid/bukusaku-be/blob/02c7395ef50718e25034289c6d813a8642cbd321/src/modules/authentication/authentication.service.ts#L35) | Unresolved payload or options |
| 2 | `NEST-JWT-001` | [src/modules/authentication/authentication.service.ts:39](https://github.com/KhoiriTahmid/bukusaku-be/blob/02c7395ef50718e25034289c6d813a8642cbd321/src/modules/authentication/authentication.service.ts#L39) | Unresolved payload or options |
| 3 | `NEST-JWT-006` | [src/modules/authentication/authentication.module.ts:12](https://github.com/KhoiriTahmid/bukusaku-be/blob/02c7395ef50718e25034289c6d813a8642cbd321/src/modules/authentication/authentication.module.ts#L12) | Cannot verify @nestjs/jwt#JwtModule.register secretOrKeyProvider |
| 4 | `NEST-PASSPORT-001` | [src/modules/authentication/strategies/jwt-refresh.strategy.ts:7](https://github.com/KhoiriTahmid/bukusaku-be/blob/02c7395ef50718e25034289c6d813a8642cbd321/src/modules/authentication/strategies/jwt-refresh.strategy.ts#L7) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 5 | `NEST-PASSPORT-001` | [src/modules/authentication/strategies/jwt.strategy.ts:6](https://github.com/KhoiriTahmid/bukusaku-be/blob/02c7395ef50718e25034289c6d813a8642cbd321/src/modules/authentication/strategies/jwt.strategy.ts#L6) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 6 | `NEST-PASSPORT-001` | [src/modules/authentication/strategies/local.strategy.ts:7](https://github.com/KhoiriTahmid/bukusaku-be/blob/02c7395ef50718e25034289c6d813a8642cbd321/src/modules/authentication/strategies/local.strategy.ts#L7) | Unresolved argument of @nestjs/passport#PassportStrategy |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.2.7 | 0 | 0 | 0 | 169 |
| `@nestjs/sequelize` | 12.0.0 | 0 | 12 | 0 | 0 |
| `@nestjs/jwt` | 12.0.2 | 0 | 1 | 3 | 2 |
| `@nestjs/testing` | 11.2.7 | 0 | 0 | 0 | 4 |
| `@nestjs/config` | 12.0.1 | 0 | 3 | 0 | 0 |
| `@nestjs/passport` | 12.0.0 | 0 | 0 | 3 | 0 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 12.0.2 | 0 | 0 | 0 | 1 |
| `sequelize` | 6.37.8 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **17** | **6** | **177** |

<details>
<summary>Results by rule (28 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 7 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 17 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 17 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 25 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 2 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 1 | 0 | 0 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 16 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 10 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 5 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 3 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 1 |
| [`NEST-SEQUELIZE-002`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/common/sequelize.utils.ts#L20-L28) | 0 | 6 | 0 | 0 |
| [`NEST-SEQUELIZE-003`](https://github.com/nestjs/sequelize/blob/57db7b1741396c90e1ef46dc293eccfecfccf0aa/lib/sequelize.module.ts#L24-L35) | 0 | 6 | 0 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 2 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/core` 11.2.7 (rules cover 12.x), `@nestjs/testing` 11.2.7 (rules cover 12.x).
- **No matching code.** The rules for `passport`, `pg`, `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@swc/cli`, `@swc/core`, `@types/bcrypt`, `@types/express`, `@types/jest`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/supertest`, `bcrypt`, `class-transformer`, `class-validator`, `cross-env`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `passport-jwt`, `passport-local`, `pg-hstore`, `prettier`, `reflect-metadata`, `sequelize-cli`, `sequelize-typescript`, `source-map-support`, `swagger-ui-express`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KhoiriTahmid/bukusaku-be.git
cd bukusaku-be
git checkout 02c7395ef50718e25034289c6d813a8642cbd321
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
