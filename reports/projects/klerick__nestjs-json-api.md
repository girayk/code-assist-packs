# klerick/nestjs-json-api

The scan reported 4 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [klerick/nestjs-json-api](https://github.com/klerick/nestjs-json-api) |
| Commit | [`e4de417`](https://github.com/klerick/nestjs-json-api/tree/e4de41736a5a177afcffd7307b81208b01bb7a5b) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 704 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 90 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 22 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 61 | The rule does not concern this place or the installed version |
| **Total** | **90** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [klerick__nestjs-json-api.csv](klerick__nestjs-json-api.csv).

## Findings

### 1. Warning: `RXJS-011`, 4 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Not reviewed |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 4 places</summary>

- [apps/json-api-server/src/app/json-api/micro-orm/micro-orm/service/controller.interceptor.ts:9](https://github.com/klerick/nestjs-json-api/blob/e4de41736a5a177afcffd7307b81208b01bb7a5b/apps/json-api-server/src/app/json-api/micro-orm/micro-orm/service/controller.interceptor.ts#L9)
- [apps/json-api-server/src/app/json-api/micro-orm/micro-orm/service/method.interceptor.ts:9](https://github.com/klerick/nestjs-json-api/blob/e4de41736a5a177afcffd7307b81208b01bb7a5b/apps/json-api-server/src/app/json-api/micro-orm/micro-orm/service/method.interceptor.ts#L9)
- [apps/json-api-server/src/app/json-api/type-orm/type-orm/service/controller.interceptor.ts:9](https://github.com/klerick/nestjs-json-api/blob/e4de41736a5a177afcffd7307b81208b01bb7a5b/apps/json-api-server/src/app/json-api/type-orm/type-orm/service/controller.interceptor.ts#L9)
- [apps/json-api-server/src/app/json-api/type-orm/type-orm/service/method.interceptor.ts:9](https://github.com/klerick/nestjs-json-api/blob/e4de41736a5a177afcffd7307b81208b01bb7a5b/apps/json-api-server/src/app/json-api/type-orm/type-orm/service/method.interceptor.ts#L9)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-MIKRO-002` | [apps/json-api-server/src/app/json-api/micro-orm/acl/rules-loader.service.ts:16](https://github.com/klerick/nestjs-json-api/blob/e4de41736a5a177afcffd7307b81208b01bb7a5b/apps/json-api-server/src/app/json-api/micro-orm/acl/rules-loader.service.ts#L16) | Unproven registration of ContextTestAcl in RulesLoaderService |
| 2 | `RXJS-007` | [apps/json-api-server-e2e/src/json-api/json-api-sdk/check-othe-call.spec.ts:133](https://github.com/klerick/nestjs-json-api/blob/e4de41736a5a177afcffd7307b81208b01bb7a5b/apps/json-api-server-e2e/src/json-api/json-api-sdk/check-othe-call.spec.ts#L133) | Unresolved argument of rxjs#lastValueFrom |
| 3 | `RXJS-007` | [apps/json-api-server-e2e/src/json-api/json-api-sdk/check-othe-call.spec.ts:139](https://github.com/klerick/nestjs-json-api/blob/e4de41736a5a177afcffd7307b81208b01bb7a5b/apps/json-api-server-e2e/src/json-api/json-api-sdk/check-othe-call.spec.ts#L139) | Unresolved argument of rxjs#lastValueFrom |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.1.29 | 0 | 0 | 0 | 48 |
| `rxjs` | 7.8.2 | 4 | 19 | 2 | 0 |
| `@nestjs/typeorm` | 11.0.3 | 0 | 0 | 0 | 6 |
| `@mikro-orm/nestjs` | 7.0.2 | 0 | 1 | 1 | 1 |
| `@nestjs/swagger` | 11.4.6 | 0 | 0 | 0 | 2 |
| `typeorm` | 0.3.31 | 0 | 0 | 0 | 2 |
| `@mikro-orm/core` | 7.1.11 | 0 | 1 | 0 | 0 |
| `pg` | 8.11.3 | 0 | 1 | 0 | 0 |
| `vite` | 7.3.6 | 0 | 0 | 0 | 1 |
| `vitest` | 4.0.9 | 0 | 0 | 0 | 1 |
| `@mikro-orm/postgresql` | 7.1.11 | 0 | 0 | 0 | 0 |
| `@nestjs/testing` | 11.1.29 | 0 | 0 | 0 | 0 |
| `@nestjs/websockets` | 11.1.29 | 0 | 0 | 0 | 0 |
| `axios` | 1.19.0 | 0 | 0 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **4** | **22** | **3** | **61** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 0 | 4 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 2 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 4 |
| [`NEST-MIKRO-001`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L57-L60) | 0 | 1 | 0 | 0 |
| [`NEST-MIKRO-002`](https://github.com/mikro-orm/nestjs/blob/62ee03b7051dd82b35f737dc95bd30fd6969c3ae/README.md#L83-L119) | 0 | 0 | 1 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 6 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 2 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 2 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 0 | 0 | 2 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 0 | 0 | 2 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 0 | 0 | 1 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 0 | 0 | 1 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 15 | 2 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 4 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 4 | 0 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 0 | 0 | 1 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/core` 11.1.29 (rules cover 12.x), `@nestjs/swagger` 11.4.6 (rules cover 12.x), `@nestjs/testing` 11.1.29 (rules cover 12.x), `@nestjs/typeorm` 11.0.3 (rules cover 12.x), `@nestjs/websockets` 11.1.29 (rules cover 12.x), `typeorm` 0.3.31 (rules cover 1.x), `vite` 7.3.6 (rules cover 8.x), `vitest` 4.0.9 (rules cover 5.x).
- **No matching code.** The rules for `@mikro-orm/postgresql`, `axios`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@mikro-orm/nestjs`, `@nestjs/core`, `@nestjs/swagger`, `@nestjs/typeorm`, `@nestjs/websockets`, `axios`, `rxjs`, `socket.io`, `zod`, so their rules did not run.
- **No rule pack.** 102 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/build-angular`, `@angular-devkit/core`, `@angular-devkit/schematics`, `@angular-eslint/eslint-plugin`, `@angular-eslint/eslint-plugin-template`, `@angular-eslint/template-parser`, `@angular/animations`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/language-service`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `@casl/ability`, `@electric-sql/pglite`, `@eslint/eslintrc`, `@faker-js/faker`, `@jorgebodega/typeorm-factory`, `@jorgebodega/typeorm-seeding`, `@mikro-orm/cli`, `@mikro-orm/decorators`, `@mikro-orm/migrations`, `@mikro-orm/mysql`, `@mikro-orm/pglite`, `@mikro-orm/seeder`, `@mikro-orm/sql-highlighter`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/platform-ws`, `@nestjs/schematics`, `@nx/angular`, `@nx/devkit`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/js`, `@nx/nest`, `@nx/node`, `@nx/plugin`, `@nx/vite`, `@nx/vitest`, `@nx/web`, `@nx/webpack`, `@nx/workspace`, `@schematics/angular`, `@suites/di.nestjs`, `@suites/doubles.vitest`, `@suites/unit`, `@swc-node/register`, `@swc/cli`, `@swc/core`, `@swc/helpers`, `@types/node`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript-eslint/utils`, `@vitest/coverage-v8`, `@vitest/ui`, `ajv`, `angular-eslint`, `autoprefixer`, `change-case-commonjs`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `jiti`, `jsdom`, `jsonc-eslint-parser`, `nestjs-cls`, `nestjs-pino`, `ng-packagr`, `nx`, `pg-mem`, `pino-http`, `pino-pretty`, `postcss`, `postcss-url`, `prettier`, `reflect-metadata`, `rollup`, `socket.io-client`, `ts-node`, `ts-toolbelt`, `tsd`, `tslib`, `typeorm-pglite`, `typescript`, `typescript-eslint`, `unplugin-swc`, `uuid`, `verdaccio`, `vite-plugin-dts`, `webpack-cli`, `webpack-dev-server`, `zod-validation-error`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/klerick/nestjs-json-api.git
cd nestjs-json-api
git checkout e4de41736a5a177afcffd7307b81208b01bb7a5b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
