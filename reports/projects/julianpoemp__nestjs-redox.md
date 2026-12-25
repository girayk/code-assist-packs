# julianpoemp/nestjs-redox

The scan reported no problems. 10 of the 45 checks stayed open.

| | |
|---|---|
| Project | [julianpoemp/nestjs-redox](https://github.com/julianpoemp/nestjs-redox) |
| Commit | [`2965317`](https://github.com/julianpoemp/nestjs-redox/tree/2965317076bd5649ba490d99bba781ed0e55023d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 38 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 45 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 17 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **45** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [julianpoemp__nestjs-redox.csv](julianpoemp__nestjs-redox.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-DI-006` | [apps/demo-express/src/app/app.controller.ts:7](https://github.com/julianpoemp/nestjs-redox/blob/2965317076bd5649ba490d99bba781ed0e55023d/apps/demo-express/src/app/app.controller.ts#L7) | Unsupported or implicit key |
| 2 | `NEST-DI-006` | [apps/demo-fastify/src/app/app.controller.ts:7](https://github.com/julianpoemp/nestjs-redox/blob/2965317076bd5649ba490d99bba781ed0e55023d/apps/demo-fastify/src/app/app.controller.ts#L7) | Unsupported or implicit key |
| 3 | `NEST-DI-009` | [apps/demo-express/src/app/app.controller.ts:7](https://github.com/julianpoemp/nestjs-redox/blob/2965317076bd5649ba490d99bba781ed0e55023d/apps/demo-express/src/app/app.controller.ts#L7) | Unsupported or implicit key |
| 4 | `NEST-DI-009` | [apps/demo-fastify/src/app/app.controller.ts:7](https://github.com/julianpoemp/nestjs-redox/blob/2965317076bd5649ba490d99bba781ed0e55023d/apps/demo-fastify/src/app/app.controller.ts#L7) | Unsupported or implicit key |
| 5 | `NEST-MOD-001` | [apps/demo-express/src/app/app.module.ts:13](https://github.com/julianpoemp/nestjs-redox/blob/2965317076bd5649ba490d99bba781ed0e55023d/apps/demo-express/src/app/app.module.ts#L13) | Unresolved import marker |
| 6 | `NEST-MOD-002` | [apps/demo-express/src/app/app.module.ts:13](https://github.com/julianpoemp/nestjs-redox/blob/2965317076bd5649ba490d99bba781ed0e55023d/apps/demo-express/src/app/app.module.ts#L13) | Unresolved import marker |
| 7 | `NEST-MOD-003` | [apps/demo-express/src/app/app.module.ts:13](https://github.com/julianpoemp/nestjs-redox/blob/2965317076bd5649ba490d99bba781ed0e55023d/apps/demo-express/src/app/app.module.ts#L13) | Unresolved import marker |
| 8 | `NEST-MOD-004` | [apps/demo-express/src/app/app.module.ts:13](https://github.com/julianpoemp/nestjs-redox/blob/2965317076bd5649ba490d99bba781ed0e55023d/apps/demo-express/src/app/app.module.ts#L13) | Unresolved collection entry |
| 9 | `NEST-MOD-005` | [apps/demo-express/src/app/app.module.ts:13](https://github.com/julianpoemp/nestjs-redox/blob/2965317076bd5649ba490d99bba781ed0e55023d/apps/demo-express/src/app/app.module.ts#L13) | Unresolved collection entry |
| 10 | `NEST-STATIC-002` | [apps/demo-express/src/app/app.module.ts:13](https://github.com/julianpoemp/nestjs-redox/blob/2965317076bd5649ba490d99bba781ed0e55023d/apps/demo-express/src/app/app.module.ts#L13) | Unresolved argument of @nestjs/serve-static#ServeStaticModule.forRoot |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 6 | 9 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `axios` | 1.22.0 | 0 | 4 | 0 | 4 |
| `@nestjs/testing` | 12.6.3 | 0 | 7 | 0 | 0 |
| `@nestjs/serve-static` | 12.1.1 | 0 | 0 | 1 | 0 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.3 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **17** | **10** | **18** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 2 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 2 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 1 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-STATIC-002`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/loaders/express.loader.ts#L45-L64) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 4 | 0 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/platform-fastify`, `@nestjs/swagger`, `rxjs`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/platform-fastify`, `@nestjs/swagger`, `express`, `fastify`, so their rules did not run.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@fastify/basic-auth`, `@jscutlery/semver`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@nx/devkit`, `@nx/eslint`, `@nx/eslint-plugin`, `@nx/js`, `@nx/nest`, `@nx/node`, `@nx/vitest`, `@nx/web`, `@nx/webpack`, `@nx/workspace`, `@swc-node/register`, `@swc/core`, `@swc/helpers`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `eslint`, `eslint-config-prettier`, `express-basic-auth`, `globals`, `handlebars`, `js-yaml`, `ngx-deploy-npm`, `nx`, `prettier`, `prettier-plugin-organize-imports`, `puppeteer`, `redoc`, `reflect-metadata`, `ts-node`, `tslib`, `typescript`, `typescript-eslint`, `verdaccio`, `webpack`, `webpack-cli`, `webpack-dev-server`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/julianpoemp/nestjs-redox.git
cd nestjs-redox
git checkout 2965317076bd5649ba490d99bba781ed0e55023d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
