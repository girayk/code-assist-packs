# MarcBuzatto/Projeto-Teste

The scan reported no problems. 6 of the 200 checks stayed open.

| | |
|---|---|
| Project | [MarcBuzatto/Projeto-Teste](https://github.com/MarcBuzatto/Projeto-Teste) |
| Commit | [`d8305f8`](https://github.com/MarcBuzatto/Projeto-Teste/tree/d8305f87ea9ab5c5909b5bb72b75c27dbaae88ff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 32 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 200 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 184 | The rule does not concern this place or the installed version |
| **Total** | **200** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MarcBuzatto__Projeto-Teste.csv](MarcBuzatto__Projeto-Teste.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NUXT-003` | [frontend/stores/auth.ts:29](https://github.com/MarcBuzatto/Projeto-Teste/blob/d8305f87ea9ab5c5909b5bb72b75c27dbaae88ff/frontend/stores/auth.ts#L29) | A condition decides whether nuxt/app#useCookie runs |
| 2 | `NUXT-003` | [frontend/stores/auth.ts:38](https://github.com/MarcBuzatto/Projeto-Teste/blob/d8305f87ea9ab5c5909b5bb72b75c27dbaae88ff/frontend/stores/auth.ts#L38) | A condition decides whether nuxt/app#useCookie runs |
| 3 | `NUXT-003` | [frontend/stores/auth.ts:76](https://github.com/MarcBuzatto/Projeto-Teste/blob/d8305f87ea9ab5c5909b5bb72b75c27dbaae88ff/frontend/stores/auth.ts#L76) | A condition decides whether nuxt/app#useCookie runs |
| 4 | `NUXT-012` | [frontend/stores/auth.ts:29](https://github.com/MarcBuzatto/Projeto-Teste/blob/d8305f87ea9ab5c5909b5bb72b75c27dbaae88ff/frontend/stores/auth.ts#L29) | A condition decides whether nuxt/app#useCookie runs |
| 5 | `NUXT-012` | [frontend/stores/auth.ts:38](https://github.com/MarcBuzatto/Projeto-Teste/blob/d8305f87ea9ab5c5909b5bb72b75c27dbaae88ff/frontend/stores/auth.ts#L38) | A condition decides whether nuxt/app#useCookie runs |
| 6 | `NUXT-012` | [frontend/stores/auth.ts:76](https://github.com/MarcBuzatto/Projeto-Teste/blob/d8305f87ea9ab5c5909b5bb72b75c27dbaae88ff/frontend/stores/auth.ts#L76) | A condition decides whether nuxt/app#useCookie runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.1.9 | 0 | 0 | 0 | 155 |
| `@nestjs/mongoose` | 11.0.3 | 0 | 0 | 0 | 9 |
| `nuxt` | 4.2.1 | 0 | 1 | 6 | 1 |
| `supertest` | 7.1.4 | 0 | 7 | 0 | 0 |
| `@nestjs/testing` | 11.1.9 | 0 | 0 | 0 | 4 |
| `@nestjs/websockets` | 11.1.9 | 0 | 0 | 0 | 4 |
| `@nestjs/axios` | 4.0.1 | 0 | 0 | 0 | 3 |
| `@nestjs/config` | 4.0.2 | 0 | 0 | 0 | 3 |
| `@nestjs/jwt` | 11.0.1 | 0 | 0 | 0 | 3 |
| `rxjs` | 7.8.2 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 11.0.14 | 0 | 0 | 0 | 1 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 1 |
| `axios` | 1.13.2 | 0 | 0 | 0 | 0 |
| `mongoose` | 8.20.1 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.1 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.25 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **10** | **6** | **184** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 0 | 0 | 1 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 0 | 2 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 5 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 14 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 14 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 13 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 13 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 13 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 13 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 13 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 9 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 5 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 4 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 0 | 0 | 2 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 0 | 2 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 0 | 0 | 1 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 0 | 2 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 0 | 0 | 2 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 9 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 9 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 9 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 9 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 2 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 1 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 1 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 1 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 1 |
| [`NUXT-003`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 0 | 3 | 1 |
| [`NUXT-012`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/cookie.ts#L509-L527) | 0 | 1 | 3 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/axios` 4.0.1 (rules cover 12.x), `@nestjs/cli` 11.0.14 (rules cover 12.x), `@nestjs/config` 4.0.2 (rules cover 12.x), `@nestjs/core` 11.1.9 (rules cover 12.x), `@nestjs/jwt` 11.0.1 (rules cover 12.x), `@nestjs/mongoose` 11.0.3 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/testing` 11.1.9 (rules cover 12.x), `@nestjs/websockets` 11.1.9 (rules cover 12.x), `mongoose` 8.20.1 (rules cover 9.x).
- **No matching code.** The rules for `axios`, `passport`, `socket.io`, `vue` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 36 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/eslintrc`, `@eslint/js`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@nuxt/icon`, `@nuxtjs/tailwindcss`, `@pinia/nuxt`, `@types/express`, `@types/jest`, `@types/node`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/supertest`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `globals`, `jest`, `jwt-decode`, `passport-google-oauth20`, `passport-jwt`, `pinia`, `prettier`, `reflect-metadata`, `socket.io-client`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `typescript-eslint`, `vue-router`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MarcBuzatto/Projeto-Teste.git
cd Projeto-Teste
git checkout d8305f87ea9ab5c5909b5bb72b75c27dbaae88ff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
