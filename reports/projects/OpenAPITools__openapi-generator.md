# OpenAPITools/openapi-generator

The scan reported 4 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [OpenAPITools/openapi-generator](https://github.com/OpenAPITools/openapi-generator) |
| Commit | [`c0de235`](https://github.com/OpenAPITools/openapi-generator/tree/c0de23594643b14271c72f98a7cf4fccf3e6e645) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,445 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 146 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 14 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 128 | The rule does not concern this place or the installed version |
| **Total** | **146** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [OpenAPITools__openapi-generator.csv](OpenAPITools__openapi-generator.csv).

## Findings

### 1. Warning: `RXJS-011`, 4 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.1, 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 4 places</summary>

- [samples/client/petstore/typescript-angular-v18-provided-in-root/tests/default/src/test/api.spec.ts:14](https://github.com/OpenAPITools/openapi-generator/blob/c0de23594643b14271c72f98a7cf4fccf3e6e645/samples/client/petstore/typescript-angular-v18-provided-in-root/tests/default/src/test/api.spec.ts#L14)
- [samples/client/petstore/typescript-angular-v19-provided-in-root/tests/default/src/test/api.spec.ts:14](https://github.com/OpenAPITools/openapi-generator/blob/c0de23594643b14271c72f98a7cf4fccf3e6e645/samples/client/petstore/typescript-angular-v19-provided-in-root/tests/default/src/test/api.spec.ts#L14)
- [samples/client/petstore/typescript-angular-v20-provided-in-root/tests/default/src/test/api.spec.ts:14](https://github.com/OpenAPITools/openapi-generator/blob/c0de23594643b14271c72f98a7cf4fccf3e6e645/samples/client/petstore/typescript-angular-v20-provided-in-root/tests/default/src/test/api.spec.ts#L14)
- [samples/client/petstore/typescript-angular-v21-provided-in-root/tests/default/src/test/api.spec.ts:14](https://github.com/OpenAPITools/openapi-generator/blob/c0de23594643b14271c72f98a7cf4fccf3e6e645/samples/client/petstore/typescript-angular-v21-provided-in-root/tests/default/src/test/api.spec.ts#L14)

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.1.18, 12.7.2 | 0 | 0 | 0 | 126 |
| `rxjs` | 7.8.1, 7.8.2 | 4 | 14 | 0 | 0 |
| `@nestjs/cli` | 11.0.12 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 11.1.3 | 0 | 0 | 0 | 1 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 0 | 0 |
| `axios` | 1.20.0, 1.21.0, 1.22.0, 1.6.1 and 1 more | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `react` | 16.14.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 16.14.0 | 0 | 0 | 0 | 0 |
| `supertest` | 7.1.1 | 0 | 0 | 0 | 0 |
| **Total** | | **4** | **14** | **0** | **128** |

<details>
<summary>Results by rule (20 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 4 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 5 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 5 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 2 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 2 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 2 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 2 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 2 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 5 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 5 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 4 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 21 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 21 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 21 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 21 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 1 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 14 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 4 | 0 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 11.0.12 (rules cover 12.x), `@nestjs/core` 11.1.18 (rules cover 12.x), `@nestjs/testing` 11.1.3 (rules cover 12.x), `react` 16.14.0 (rules cover 19.x), `react-dom` 16.14.0 (rules cover 19.x).
- **No matching code.** The rules for `@nestjs/axios`, `axios`, `cookie-parser`, `supertest` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/axios`, `@nestjs/core`, `@nestjs/testing`, `axios`, `cookie-parser`, `cors`, `express`, `graphql`, `rxjs`, `supertest`, so their rules did not run.
- **Compiled files.** 3 bundled or binary files were left out.
- **No rule pack.** 171 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular/animations`, `@angular/build`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/language-service`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@babel/cli`, `@babel/core`, `@babel/plugin-proposal-class-properties`, `@babel/plugin-proposal-decorators`, `@babel/plugin-proposal-do-expressions`, `@babel/plugin-proposal-export-default-from`, `@babel/plugin-proposal-export-namespace-from`, `@babel/plugin-proposal-function-bind`, `@babel/plugin-proposal-function-sent`, `@babel/plugin-proposal-json-strings`, `@babel/plugin-proposal-logical-assignment-operators`, `@babel/plugin-proposal-nullish-coalescing-operator`, `@babel/plugin-proposal-numeric-separator`, `@babel/plugin-proposal-optional-chaining`, `@babel/plugin-proposal-pipeline-operator`, `@babel/plugin-proposal-throw-expressions`, `@babel/plugin-syntax-dynamic-import`, `@babel/plugin-syntax-import-meta`, `@babel/plugin-transform-flow-strip-types`, `@babel/preset-env`, `@babel/preset-flow`, `@babel/register`, `@docusaurus/core`, `@docusaurus/plugin-google-analytics`, `@docusaurus/preset-classic`, `@docusaurus/utils`, `@eslint/eslintrc`, `@eslint/js`, `@esm-bundle/chai`, `@nestjs/common`, `@nestjs/http-client`, `@nestjs/platform-express`, `@nestjs/schematics`, `@playwright/test`, `@swc/cli`, `@swc/core`, `@types/bluebird`, `@types/chai`, `@types/cookie-parser`, `@types/express`, `@types/form-data`, `@types/isomorphic-fetch`, `@types/jasmine`, `@types/jasminewd2`, `@types/jest`, `@types/jquery`, `@types/jsdom`, `@types/mocha`, `@types/node`, `@types/node-fetch`, `@types/qunit`, `@types/request`, `@types/rewire`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@web/test-runner`, `@web/test-runner-puppeteer`, `angular`, `angular-mocks`, `apollo-datasource-rest`, `apollo-server-express`, `aurelia-framework`, `aurelia-http-client`, `babel-preset-env`, `babel-preset-react-app`, `babel-register`, `bluebird`, `body-parser`, `browserify`, `camelcase`, `chai`, `chai-as-promised`, `classnames`, `concurrently`, `core-js`, `es6-promise`, `esbuild`, `eslint`, `eslint-config-airbnb-base`, `eslint-config-prettier`, `eslint-config-standard-with-typescript`, `eslint-plugin-import`, `eslint-plugin-n`, `eslint-plugin-prettier`, `eslint-plugin-promise`, `expect.js`, `express-openapi-validator`, `flow-copy-source`, `form-data`, `globals`, `graphql-combine`, `immutable`, `inversify`, `isomorphic-fetch`, `jasmine-core`, `jasmine-spec-reporter`, `jest`, `jquery`, `js-yaml`, `jsdom`, `karma`, `karma-chrome-launcher`, `karma-closure`, `karma-coverage`, `karma-coverage-istanbul-reporter`, `karma-jasmine`, `karma-jasmine-html-reporter`, `lodash`, `lodash.merge`, `lodash.template`, `mocha`, `n8n-workflow`, `ng-packagr`, `nock`, `node-fetch`, `node-qunit-puppeteer`, `nodemon`, `normalizr`, `ono`, `openapi-sampler`, `path`, `portable-fetch`, `prettier`, `prism-react-renderer`, `qunit`, `raw-loader`, `redux-query`, `redux-saga`, `redux-ts-simple`, `reflect-metadata`, `request`, `requirejs`, `reselect`, `rewire`, `rimraf`, `should`, `sinon`, `source-map-support`, `superagent`, `swagger-ui-express`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsify`, `tslib`, `tslint`, `typescript`, `typescript-eslint`, `typings`, `undici`, `wait-on`, `webpack`, `webpack-cli`, `whatwg-fetch`, `winston`, `zapier-platform-core`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/OpenAPITools/openapi-generator.git
cd openapi-generator
git checkout c0de23594643b14271c72f98a7cf4fccf3e6e645
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
