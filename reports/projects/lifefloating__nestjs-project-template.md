# lifefloating/nestjs-project-template

The scan reported 1 error and 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [lifefloating/nestjs-project-template](https://github.com/lifefloating/nestjs-project-template), "NestJS project structure template with best practices using Fastify, Prisma, MongoDB, and Bun" |
| Commit | [`e1ccdc0`](https://github.com/lifefloating/nestjs-project-template/tree/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 48 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 222 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 158 | The code follows the rule |
| Open | 31 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 30 | The rule does not concern this place or the installed version |
| **Total** | **222** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lifefloating__nestjs-project-template.csv](lifefloating__nestjs-project-template.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Error: `PRISMA-011`

| | |
|---|---|
| Rule | `PRISMA-011` ([source](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266)) |
| Severity | Error |
| Library | `@prisma/client` 7.10.1 |
| Location | [prisma/seed.ts:4](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/prisma/seed.ts#L4) |
| Review | Confirmed by reading the code |

```ts
const prisma = new PrismaClient();
```

**Problem.** new PrismaClient() requires exactly one of adapter or accelerateUrl; providing neither or both throws.

**Fix.** Pass a driver adapter, for example new PrismaClient({ adapter }), or an Accelerate URL, new PrismaClient({ accelerateUrl }).

**Evidence.** The lock file installs Prisma 7. Its client needs either `adapter` or `accelerateUrl`, and this call passes neither. The schema also still uses the Prisma 6 form of `datasource`, so `prisma generate` stops with error P1012. Until that is fixed, the script stops earlier, at the import of the client.

### 2. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [src/common/interceptors/logging.interceptor.ts:10](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/common/interceptors/logging.interceptor.ts#L10)
- [src/common/interceptors/transform.interceptor.ts:8](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/common/interceptors/transform.interceptor.ts#L8)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **31** | |

<details>
<summary>All 31 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/storage/providers/s3-storage.provider.ts:63](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/storage/providers/s3-storage.provider.ts#L63) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [src/storage/providers/s3-storage.provider.ts:121](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/storage/providers/s3-storage.provider.ts#L121) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/storage/providers/s3-storage.provider.ts:135](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/storage/providers/s3-storage.provider.ts#L135) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-005` | [src/storage/providers/s3-storage.provider.ts:63](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/storage/providers/s3-storage.provider.ts#L63) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-005` | [src/storage/providers/s3-storage.provider.ts:121](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/storage/providers/s3-storage.provider.ts#L121) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 6 | `AWS-S3-005` | [src/storage/providers/s3-storage.provider.ts:135](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/storage/providers/s3-storage.provider.ts#L135) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 7 | `AWS-S3-007` | [src/storage/providers/s3-storage.provider.ts:40](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/storage/providers/s3-storage.provider.ts#L40) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 8 | `AWS-S3-008` | [src/storage/providers/s3-storage.provider.ts:40](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/storage/providers/s3-storage.provider.ts#L40) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 9 | `BETTER-AUTH-004` | [src/auth/auth.implement.ts:44](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/auth/auth.implement.ts#L44) | Cannot verify better-auth#betterAuth secret |
| 10 | `NEST-CONFIG-005` | [src/config/config.module.ts:78](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/config/config.module.ts#L78) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 11 | `NEST-DI-002` | [src/main.ts:29](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/main.ts#L29) | Unresolved lookup lifetime |
| 12 | `NEST-DI-003` | [src/main.ts:29](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/main.ts#L29) | Unresolved lookup lifetime |
| 13 | `NEST-DI-006` | [src/config/config.service.ts:7](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/config/config.service.ts#L7) | unavailable value NestConfigService at src/config/config.service.ts:7 |
| 14 | `NEST-DI-006` | [src/mailer/mailer.service.ts:15](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/mailer/mailer.service.ts#L15) | unavailable value ConfigService at src/mailer/mailer.service.ts:15 |
| 15 | `NEST-DI-009` | [src/config/config.service.ts:7](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/config/config.service.ts#L7) | unavailable value NestConfigService at src/config/config.service.ts:7 |
| 16 | `NEST-DI-009` | [src/mailer/mailer.service.ts:15](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/mailer/mailer.service.ts#L15) | unavailable value ConfigService at src/mailer/mailer.service.ts:15 |
| 17 | `NEST-MOD-001` | [src/config/config.module.ts:78](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/config/config.module.ts#L78) | Unresolved import marker |
| 18 | `NEST-MOD-001` | [src/mailer/mailer.module.ts:6](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/mailer/mailer.module.ts#L6) | Unresolved import marker |
| 19 | `NEST-MOD-002` | [src/config/config.module.ts:78](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/config/config.module.ts#L78) | Unresolved import marker |
| 20 | `NEST-MOD-002` | [src/mailer/mailer.module.ts:6](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/mailer/mailer.module.ts#L6) | Unresolved import marker |
| 21 | `NEST-MOD-003` | [src/config/config.module.ts:78](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/config/config.module.ts#L78) | Unresolved import marker |
| 22 | `NEST-MOD-003` | [src/mailer/mailer.module.ts:6](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/mailer/mailer.module.ts#L6) | Unresolved import marker |
| 23 | `NEST-MOD-004` | [src/config/config.module.ts:78](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/config/config.module.ts#L78) | Unresolved collection entry |
| 24 | `NEST-MOD-004` | [src/mailer/mailer.module.ts:6](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/mailer/mailer.module.ts#L6) | Unresolved collection entry |
| 25 | `NEST-MOD-005` | [src/config/config.module.ts:78](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/config/config.module.ts#L78) | Unresolved collection entry |
| 26 | `NEST-MOD-005` | [src/mailer/mailer.module.ts:6](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/mailer/mailer.module.ts#L6) | Unresolved collection entry |
| 27 | `NEST-MOD-008` | [src/config/config.module.ts:80](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/config/config.module.ts#L80) | Unresolved collection entry |
| 28 | `NEST-MOD-009` | [src/config/config.module.ts:80](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/config/config.module.ts#L80) | Unresolved local export token |
| 29 | `NEST-OAS-006` | [src/main.ts:94](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/main.ts#L94) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 30 | `NEST-PIPE-002` | [src/main.ts:49](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/main.ts#L49) | Unresolved callable member transform |
| 31 | `NODEMAILER-009` | [src/mailer/mailer.service.ts:18](https://github.com/lifefloating/nestjs-project-template/blob/e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a/src/mailer/mailer.service.ts#L18) | Cannot verify nodemailer#createTransport secure |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 142 | 19 | 8 |
| `@aws-sdk/client-s3` | 3.1189.0 | 0 | 0 | 8 | 3 |
| `@prisma/client` | 7.10.1 | 1 | 6 | 0 | 1 |
| `nodemailer` | 10.6.7 | 0 | 3 | 1 | 4 |
| `pino` | 10.4.0 | 0 | 3 | 0 | 4 |
| `stripe` | 17.7.0 | 0 | 0 | 0 | 6 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 1 | 0 |
| `better-auth` | 1.7.30 | 0 | 1 | 1 | 1 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 1 | 1 |
| `rxjs` | 7.8.2 | 2 | 0 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 1 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 1 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.9 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **158** | **31** | **30** |

<details>
<summary>Results by rule (68 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 0 | 0 | 1 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 2 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 4 | 0 | 0 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 1 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 1 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 15 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 15 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 14 | 2 | 2 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 14 | 2 | 2 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 14 | 2 | 2 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 16 | 2 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 16 | 2 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 13 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 4 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 9 | 1 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 1 | 0 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 5 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 0 | 0 | 1 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 1 | 0 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 0 | 0 | 1 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `stripe` 17.7.0 (rules cover 23.x).
- **No matching code.** The rules for `@nestjs/jwt`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/testing`, `fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 47 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@biomejs/biome`, `@commitlint/cli`, `@commitlint/config-conventional`, `@fastify/compress`, `@fastify/cors`, `@fastify/helmet`, `@fastify/multipart`, `@fastify/static`, `@nestjs/common`, `@nestjs/schematics`, `@swc/cli`, `@swc/core`, `@types/ali-oss`, `@types/bun`, `@types/js-yaml`, `@types/lodash`, `@types/node`, `@types/passport-jwt`, `@types/passport-local`, `@types/supertest`, `@types/uuid`, `ali-oss`, `bcryptjs`, `class-transformer`, `class-validator`, `cos-nodejs-sdk-v5`, `dayjs`, `dotenv`, `fastify-multer`, `husky`, `joi`, `js-yaml`, `lodash`, `mjml`, `mongodb`, `nestjs-i18n`, `passport-jwt`, `passport-local`, `pino-datadog-transport`, `pino-pretty`, `prisma`, `reflect-metadata`, `rimraf`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lifefloating/nestjs-project-template.git
cd nestjs-project-template
git checkout e1ccdc0afaf67cb792e2bf16760d4a6f3c3a169a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
