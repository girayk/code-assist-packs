# caiocampos/modular-server

The scan reported no problems. 11 of the 45 checks stayed open.

| | |
|---|---|
| Project | [caiocampos/modular-server](https://github.com/caiocampos/modular-server), "Servidor modular mesclando outros servidores nest.js" |
| Commit | [`5608aaa`](https://github.com/caiocampos/modular-server/tree/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 45 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **45** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [caiocampos__modular-server.csv](caiocampos__modular-server.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-MOD-001` | [src/app.module.ts:9](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/app.module.ts#L9) | Unresolved import marker |
| 2 | `NEST-MOD-001` | [src/app.module.ts:10](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/app.module.ts#L10) | Unresolved import marker |
| 3 | `NEST-MOD-002` | [src/app.module.ts:9](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/app.module.ts#L9) | Unresolved import marker |
| 4 | `NEST-MOD-002` | [src/app.module.ts:10](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/app.module.ts#L10) | Unresolved import marker |
| 5 | `NEST-MOD-003` | [src/app.module.ts:9](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/app.module.ts#L9) | Unresolved import marker |
| 6 | `NEST-MOD-003` | [src/app.module.ts:10](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/app.module.ts#L10) | Unresolved import marker |
| 7 | `NEST-MOD-004` | [src/app.module.ts:9](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/app.module.ts#L9) | Unresolved collection entry |
| 8 | `NEST-MOD-004` | [src/app.module.ts:10](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/app.module.ts#L10) | Unresolved collection entry |
| 9 | `NEST-MOD-005` | [src/app.module.ts:9](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/app.module.ts#L9) | Unresolved collection entry |
| 10 | `NEST-MOD-005` | [src/app.module.ts:10](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/app.module.ts#L10) | Unresolved collection entry |
| 11 | `NEST-PIPE-002` | [src/main.ts:21](https://github.com/caiocampos/modular-server/blob/5608aaaf57ff895a5e6de0263faa9294e4cc3e0e/src/main.ts#L21) | Unresolved callable member transform |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 12.6.3 | 0 | 7 | 11 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `axios` | 1.21.1 | 0 | 4 | 0 | 4 |
| `@nestjs/config` | 12.1.1 | 0 | 3 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/testing` | 12.6.3 | 0 | 1 | 0 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 0 | 0 | 0 |
| `@nestjs/mongoose` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 12.6.3 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `mongoose` | 9.13.1 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **16** | **11** | **18** |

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
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 1 | 2 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 1 | 0 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `@nestjs/jwt`, `@nestjs/mongoose`, `@nestjs/passport`, `@nestjs/platform-fastify`, `@nestjs/schedule`, `mongoose`, `passport`, `rxjs`, `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/schematics`, `@rspack/core`, `@types/bcrypt`, `@types/jest`, `@types/node`, `@types/passport-jwt`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bcrypt`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `jest`, `passport-jwt`, `prettier`, `reflect-metadata`, `rimraf`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsconfig-paths-webpack-plugin`, `typescript`, `webpack-node-externals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/caiocampos/modular-server.git
cd modular-server
git checkout 5608aaaf57ff895a5e6de0263faa9294e4cc3e0e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
