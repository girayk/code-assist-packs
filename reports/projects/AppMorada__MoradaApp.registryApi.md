# AppMorada/MoradaApp.registryApi

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [AppMorada/MoradaApp.registryApi](https://github.com/AppMorada/MoradaApp.registryApi) |
| Commit | [`a2a1583`](https://github.com/AppMorada/MoradaApp.registryApi/tree/a2a1583ab2af47bc4bee732e44f641e5bf7f7d65) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 475 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 887 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 885 | The rule does not concern this place or the installed version |
| **Total** | **887** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AppMorada__MoradaApp.registryApi.csv](AppMorada__MoradaApp.registryApi.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.1 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [src/infra/http/interceptors/logger.interceptor.ts:10](https://github.com/AppMorada/MoradaApp.registryApi/blob/a2a1583ab2af47bc4bee732e44f641e5bf7f7d65/src/infra/http/interceptors/logger.interceptor.ts#L10)

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 6.3.4 | 0 | 0 | 0 | 789 |
| `@nestjs/core` | 10.3.10 | 0 | 0 | 0 | 34 |
| `@nestjs/throttler` | 5.2.0 | 0 | 0 | 0 | 22 |
| `nodemailer` | 6.9.14 | 0 | 0 | 0 | 9 |
| `zod` | 3.23.8 | 0 | 0 | 0 | 7 |
| `@nestjs/jwt` | 10.2.0 | 0 | 0 | 0 | 6 |
| `typeorm` | 0.3.20 | 0 | 0 | 0 | 6 |
| `@nestjs/testing` | 10.3.10 | 0 | 0 | 0 | 5 |
| `@nestjs/event-emitter` | 2.0.4 | 0 | 0 | 0 | 4 |
| `@nestjs/terminus` | 10.2.3 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 10.4.2 | 0 | 0 | 0 | 1 |
| `cookie-parser` | 1.4.6 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.1 | 1 | 0 | 0 | 0 |
| `@nestjs/axios` | 3.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/cache-manager` | 2.2.2 | 0 | 0 | 0 | 0 |
| `@nestjs/typeorm` | 10.0.2 | 0 | 0 | 0 | 0 |
| `axios` | 1.7.2 | 0 | 0 | 0 | 0 |
| `express` | 4.19.2 | 0 | 0 | 0 | 0 |
| `pg` | 8.12.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **1** | **0** | **885** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-004`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L129-L151) | 0 | 1 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 0 | 0 | 4 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 32 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 4 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 5 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 0 | 0 | 11 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 0 | 0 | 11 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 164 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 461 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 164 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 2 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 0 | 4 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 6 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/axios` 3.0.2 (rules cover 12.x), `@nestjs/cache-manager` 2.2.2 (rules cover 12.x), `@nestjs/cli` 10.4.2 (rules cover 12.x), `@nestjs/core` 10.3.10 (rules cover 12.x), `@nestjs/event-emitter` 2.0.4 (rules cover 12.x), `@nestjs/jwt` 10.2.0 (rules cover 12.x), `@nestjs/terminus` 10.2.3 (rules cover 12.x), `@nestjs/testing` 10.3.10 (rules cover 12.x), `@nestjs/throttler` 5.2.0 (rules cover 6.x), `@nestjs/typeorm` 10.0.2 (rules cover 12.x), `express` 4.19.2 (rules cover 5.x), `nodemailer` 6.9.14 (rules cover 10.x), `supertest` 6.3.4 (rules cover 7.x), `typeorm` 0.3.20 (rules cover 1.x), `zod` 3.23.8 (rules cover 4.x).
- **No matching code.** The rules for `axios`, `pg` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `express`, so their rules did not run.
- **No rule pack.** 57 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/config-conventional`, `@compodoc/compodoc`, `@google-cloud/error-reporting`, `@google-cloud/opentelemetry-cloud-trace-exporter`, `@google-cloud/pubsub`, `@nestjs/common`, `@nestjs/platform-express`, `@opentelemetry/exporter-zipkin`, `@opentelemetry/instrumentation`, `@opentelemetry/instrumentation-express`, `@opentelemetry/instrumentation-http`, `@opentelemetry/instrumentation-nestjs-core`, `@opentelemetry/resources`, `@opentelemetry/sdk-trace-base`, `@opentelemetry/sdk-trace-node`, `@opentelemetry/semantic-conventions`, `@swc/cli`, `@swc/core`, `@types/bcrypt`, `@types/cookie-parser`, `@types/express`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/supertest`, `@types/swagger-ui-express`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcrypt`, `cache-manager`, `class-transformer`, `class-validator`, `commitizen`, `commitlint`, `concurrently`, `cz-conventional-changelog`, `dotenv`, `dotenv-cli`, `eslint`, `eslint-config-standard-with-typescript`, `eslint-plugin-import`, `eslint-plugin-n`, `eslint-plugin-promise`, `firebase-admin`, `firebase-functions-test`, `husky`, `jest`, `lint-staged`, `npm-watch`, `prettier`, `reflect-metadata`, `swagger-ui-express`, `ts-jest`, `ts-node`, `tsconfig-paths`, `typescript`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AppMorada/MoradaApp.registryApi.git
cd MoradaApp.registryApi
git checkout a2a1583ab2af47bc4bee732e44f641e5bf7f7d65
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
