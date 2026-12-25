# notiz-dev/nestjs-prisma-starter

The scan reported no problems.

| | |
|---|---|
| Project | [notiz-dev/nestjs-prisma-starter](https://github.com/notiz-dev/nestjs-prisma-starter), "NestJS Prisma Client Starter Project" |
| Commit | [`225e5a9`](https://github.com/notiz-dev/nestjs-prisma-starter/tree/225e5a906865df237a681c1ad228a3ecf2909326) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 49 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 128 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 128 | The rule does not concern this place or the installed version |
| **Total** | **128** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [notiz-dev__nestjs-prisma-starter.csv](notiz-dev__nestjs-prisma-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 10.1.0 | 0 | 0 | 0 | 95 |
| `@nestjs/testing` | 10.1.0 | 0 | 0 | 0 | 9 |
| `@nestjs/graphql` | 12.0.8 | 0 | 0 | 0 | 7 |
| `@prisma/client` | 5.0.0 | 0 | 0 | 0 | 7 |
| `@nestjs/jwt` | 10.1.0 | 0 | 0 | 0 | 4 |
| `@nestjs/config` | 3.0.0 | 0 | 0 | 0 | 3 |
| `@nestjs/cli` | 10.1.10 | 0 | 0 | 0 | 1 |
| `@nestjs/passport` | 10.0.0 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 7.1.2 | 0 | 0 | 0 | 1 |
| `@apollo/server` | 4.7.5 | 0 | 0 | 0 | 0 |
| `graphql` | 16.7.1 | 0 | 0 | 0 | 0 |
| `passport` | 0.6.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.1 | 0 | 0 | 0 | 0 |
| `supertest` | 6.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **128** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 1 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 2 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 2 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 15 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 15 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 0 | 0 | 3 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 0 | 0 | 3 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 4 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 1 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 8 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 8 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 8 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 8 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 8 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 11 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 4 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 5 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@apollo/server` 4.7.5 (rules cover 6.x), `@nestjs/cli` 10.1.10 (rules cover 12.x), `@nestjs/config` 3.0.0 (rules cover 12.x), `@nestjs/core` 10.1.0 (rules cover 12.x), `@nestjs/graphql` 12.0.8 (rules cover 14.x), `@nestjs/jwt` 10.1.0 (rules cover 12.x), `@nestjs/passport` 10.0.0 (rules cover 12.x), `@nestjs/swagger` 7.1.2 (rules cover 12.x), `@nestjs/testing` 10.1.0 (rules cover 12.x), `@prisma/client` 5.0.0 (rules cover 7.x), `graphql` 16.7.1 (rules cover 17.x), `passport` 0.6.0 (rules cover 0.x), `supertest` 6.3.3 (rules cover 7.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@devoxa/prisma-relay-cursor-connection`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@swc/cli`, `@swc/core`, `@types/bcrypt`, `@types/chance`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcrypt`, `chance`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `graphql-scalars`, `graphql-subscriptions`, `jest`, `nestjs-prisma`, `passport-jwt`, `prettier`, `prisma`, `prisma-dbml-generator`, `reflect-metadata`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/notiz-dev/nestjs-prisma-starter.git
cd nestjs-prisma-starter
git checkout 225e5a906865df237a681c1ad228a3ecf2909326
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
