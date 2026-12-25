# rxap-mirror/packages

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [rxap-mirror/packages](https://github.com/rxap-mirror/packages), "Reactive Application Platform, or RxAP for short, is a collection of software modules and tools. With the help of RxAP, the development effort of web and cloud applications can be significantly reduce" |
| Commit | [`ce5eed9`](https://github.com/rxap-mirror/packages/tree/ce5eed93247790db827328135c983ad9fae448aa) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4,862 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 25 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 18 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **25** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rxap-mirror__packages.csv](rxap-mirror__packages.csv).

## Findings

### 1. Warning: `RXJS-011`, 2 places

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

- [demos/angular/src/feature/accordion/complex-accordion/table-demo-panel/table-demo-panel.component.ts:4](https://github.com/rxap-mirror/packages/blob/ce5eed93247790db827328135c983ad9fae448aa/demos/angular/src/feature/accordion/complex-accordion/table-demo-panel/table-demo-panel.component.ts#L4)
- [demos/angular/src/feature/accordion/complex-accordion/tree-table-demo-panel/tree-table-demo-panel.component.ts:4](https://github.com/rxap-mirror/packages/blob/ce5eed93247790db827328135c983ad9fae448aa/demos/angular/src/feature/accordion/complex-accordion/tree-table-demo-panel/tree-table-demo-panel.component.ts#L4)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-CONFIG-005` | [demos/nest/src/app/app.module.ts:27](https://github.com/rxap-mirror/packages/blob/ce5eed93247790db827328135c983ad9fae448aa/demos/nest/src/app/app.module.ts#L27) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 2 | `OPENAI-002` | [packages/plugin/gpt/src/generators/documentation/open-ai-instance.ts:11](https://github.com/rxap-mirror/packages/blob/ce5eed93247790db827328135c983ad9fae448aa/packages/plugin/gpt/src/generators/documentation/open-ai-instance.ts#L11) | Unresolved argument of openai#OpenAI |
| 3 | `OPENAI-003` | [packages/plugin/gpt/src/generators/documentation/open-ai-instance.ts:11](https://github.com/rxap-mirror/packages/blob/ce5eed93247790db827328135c983ad9fae448aa/packages/plugin/gpt/src/generators/documentation/open-ai-instance.ts#L11) | Cannot verify openai#OpenAI httpAgent |
| 4 | `OPENAI-006` | [packages/plugin/gpt/src/generators/documentation/simple-prompt.ts:100](https://github.com/rxap-mirror/packages/blob/ce5eed93247790db827328135c983ad9fae448aa/packages/plugin/gpt/src/generators/documentation/simple-prompt.ts#L100) | Cannot verify openai#OpenAI timeout |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `openai` | 7.57.0 | 0 | 1 | 3 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 2 | 1 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 3 | 0 | 0 |
| `rxjs` | 7.8.2 | 2 | 0 | 0 | 0 |
| `@nestjs/cache-manager` | 12.0.5 | 0 | 1 | 0 | 0 |
| `@nestjs/core` | 12.6.0 | 0 | 1 | 0 | 0 |
| `@nestjs/swagger` | 12.1.2 | 0 | 1 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 1 | 0 | 0 |
| `@sentry/node` | 11.16.0 | 0 | 1 | 0 | 0 |
| `@supabase/supabase-js` | 2.119.0 | 0 | 1 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 1 |
| `ioredis` | 6.0.0 | 0 | 1 | 0 | 0 |
| `playwright` | 1.65.1 | 0 | 1 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 1 | 0 | 0 |
| `typeorm` | 1.1.3 | 0 | 1 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 1 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/cqrs` | 12.1.3 | 0 | 0 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 12.6.0 | 0 | 0 | 0 | 0 |
| `@nestjs/mongoose` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/sequelize` | 12.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.0 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 12.6.0 | 0 | 0 | 0 | 0 |
| `axios` | 1.21.1 | 0 | 0 | 0 | 0 |
| `react` | 19.3.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.16 | 0 | 0 | 0 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **18** | **4** | **1** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 1 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 1 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 1 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SENTRY-NODE-001`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/node/package.json#L9-L11) | 0 | 1 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x), `tailwindcss` 3.4.16 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `@nestjs/axios`, `@nestjs/cqrs`, `@nestjs/jwt`, `@nestjs/microservices`, `@nestjs/mongoose`, `@nestjs/sequelize`, `@nestjs/serve-static`, `@nestjs/terminus`, `@nestjs/testing`, `axios`, `react`, `react-dom` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/axios`, `@nestjs/cache-manager`, `@nestjs/config`, `@nestjs/core`, `@nestjs/cqrs`, `@nestjs/jwt`, `@nestjs/microservices`, `@nestjs/swagger`, `@nestjs/terminus`, `@nestjs/throttler`, `@nestjs/typeorm`, `@sentry/node`, `cookie-parser`, `helmet`, `ioredis`, `jsonwebtoken`, `rxjs`, `typeorm`, `zod`, so their rules did not run.
- **No rule pack.** 193 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular-devkit/core`, `@angular-devkit/schematics`, `@angular-eslint/eslint-plugin`, `@angular-eslint/eslint-plugin-template`, `@angular-eslint/template-parser`, `@angular/animations`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/language-service`, `@angular/localize`, `@angular/material`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@angular/service-worker`, `@apidevtools/json-schema-ref-parser`, `@commitlint/cli`, `@commitlint/config-conventional`, `@compodoc/compodoc`, `@ctrl/tinycolor`, `@enio.ai/typedoc`, `@eslint/eslintrc`, `@eslint/js`, `@faker-js/faker`, `@gitbeaker/requester-utils`, `@gitbeaker/rest`, `@jsdevtools/coverage-istanbul-loader`, `@keyv/postgres`, `@kvs/storage`, `@langchain/community`, `@langchain/core`, `@langchain/openai`, `@langchain/textsplitters`, `@localazy/cli`, `@marker.io/browser`, `@material/material-color-utilities`, `@mdi/angular-material`, `@mendable/firecrawl-js`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@ng-prism/core`, `@ng-prism/plugin-jsdoc`, `@nx/angular`, `@nx/devkit`, `@nx/esbuild`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/jest`, `@nx/js`, `@nx/nest`, `@nx/node`, `@nx/plugin`, `@nx/web`, `@nx/webpack`, `@openfga/sdk`, `@schematics/angular`, `@sentry/angular`, `@sentry/browser`, `@sentry/core`, `@sentry/nestjs`, `@sentry/profiling-node`, `@sentry/types`, `@sentry/utils`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@swc/helpers`, `@swc/jest`, `@tailwindcss/typography`, `@types/adm-zip`, `@types/amqplib`, `@types/cookie-parser`, `@types/csurf`, `@types/fs-extra`, `@types/jest`, `@types/lodash`, `@types/marked`, `@types/mock-fs`, `@types/node`, `@types/passport-jwt`, `@types/sanitize-html`, `@types/semver`, `@types/supertest`, `@types/xml2js`, `@types/xmldom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript-eslint/utils`, `@ucanto/principal`, `@vitest/coverage-v8`, `@web3-storage/w3up-client`, `adm-zip`, `ajv`, `alias-quokka-plugin`, `amqp-connection-manager`, `amqplib`, `angular-eslint`, `angular-oauth2-oidc`, `angular-oauth2-oidc-jwks`, `angular-quokka-plugin`, `auth0`, `autoprefixer`, `cache-manager`, `class-transformer`, `class-validator`, `colors`, `env-cmd`, `eslint`, `eslint-config-prettier`, `files-from-path`, `firebase`, `firebase-admin`, `form-data`, `glob`, `globals`, `handlebars`, `highlight.js`, `html-webpack-plugin`, `husky`, `iconv-lite`, `ignore`, `jest`, `jest-environment-jsdom`, `jest-environment-node`, `jest-junit`, `jest-preset-angular`, `jest-util`, `joi`, `jsdom`, `jsonc-eslint-parser`, `jwks-rsa`, `katex`, `keycloak-js`, `keyv`, `langchain`, `lodash`, `marked`, `marked-katex-extension`, `minio`, `mock-fs`, `n8n-workflow`, `neo4j-driver`, `ng-mocks`, `ng-packagr`, `ngx-highlightjs`, `ngx-markdown`, `node-vault`, `nx`, `nx-cloud`, `openapi-types`, `passport-jwt`, `postcss`, `postcss-import`, `postcss-preset-env`, `postcss-url`, `prettier`, `reflect-metadata`, `sanitize-html`, `semver`, `socket.io-client`, `swagger-ui-express`, `tar`, `tiktoken`, `tmp-promise`, `ts-jest`, `ts-morph`, `ts-node`, `tslib`, `typedoc`, `typedoc-github-wiki-theme`, `typedoc-plugin-markdown`, `typedoc-plugin-rename-defaults`, `typedoc-theme-hierarchy`, `typescript`, `typescript-eslint`, `uuid`, `verdaccio`, `web3.storage`, `webpack`, `webpack-cli`, `webpack-dev-server`, `xliff`, `xml2js`, `xmldom`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rxap-mirror/packages.git
cd packages
git checkout ce5eed93247790db827328135c983ad9fae448aa
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
