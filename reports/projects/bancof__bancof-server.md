# bancof/bancof-server

The scan reported no problems. 11 of the 484 checks stayed open.

| | |
|---|---|
| Project | [bancof/bancof-server](https://github.com/bancof/bancof-server) |
| Commit | [`99ac574`](https://github.com/bancof/bancof-server/tree/99ac574455702c9aa80c24aea8451f68da81a7dd) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 39 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 484 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 23 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 450 | The rule does not concern this place or the installed version |
| **Total** | **484** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bancof__bancof-server.csv](bancof__bancof-server.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JWT-001` | [src/auth/auth.service.ts:44](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.service.ts#L44) | A condition decides whether jsonwebtoken#sign runs |
| 2 | `JWT-002` | [src/auth/auth.service.ts:22](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.service.ts#L22) | Unresolved argument of jsonwebtoken#sign |
| 3 | `JWT-002` | [src/auth/auth.service.ts:44](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.service.ts#L44) | A condition decides whether jsonwebtoken#sign runs |
| 4 | `JWT-003` | [src/auth/auth.middleware.ts:27](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.middleware.ts#L27) | Unresolved argument of jsonwebtoken#verify |
| 5 | `JWT-003` | [src/auth/auth.service.ts:30](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.service.ts#L30) | Unresolved argument of jsonwebtoken#verify |
| 6 | `JWT-006` | [src/auth/auth.service.ts:44](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.service.ts#L44) | A condition decides whether jsonwebtoken#sign runs |
| 7 | `JWT-007` | [src/auth/auth.service.ts:44](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.service.ts#L44) | A condition decides whether jsonwebtoken#sign runs |
| 8 | `JWT-008` | [src/auth/auth.service.ts:44](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.service.ts#L44) | A condition decides whether jsonwebtoken#sign runs |
| 9 | `JWT-011` | [src/auth/auth.service.ts:44](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.service.ts#L44) | A condition decides whether jsonwebtoken#sign runs |
| 10 | `JWT-012` | [src/auth/auth.service.ts:44](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.service.ts#L44) | A condition decides whether jsonwebtoken#sign runs |
| 11 | `JWT-015` | [src/auth/auth.service.ts:44](https://github.com/bancof/bancof-server/blob/99ac574455702c9aa80c24aea8451f68da81a7dd/src/auth/auth.service.ts#L44) | A condition decides whether jsonwebtoken#sign runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 9.3.9 | 0 | 0 | 0 | 378 |
| `@nestjs/mongoose` | 9.2.1 | 0 | 0 | 0 | 52 |
| `jsonwebtoken` | 9.0.0 | 0 | 17 | 11 | 4 |
| `supertest` | 6.3.3 | 0 | 0 | 0 | 7 |
| `@aws-sdk/client-s3` | 3.297.0 | 0 | 4 | 0 | 1 |
| `@nestjs/config` | 2.3.1 | 0 | 0 | 0 | 3 |
| `@nestjs/schedule` | 2.2.0 | 0 | 0 | 0 | 2 |
| `rxjs` | 7.8.0 | 0 | 2 | 0 | 0 |
| `@nestjs/axios` | 1.0.1 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 9.3.0 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 9.3.9 | 0 | 0 | 0 | 1 |
| `mongoose` | 6.10.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **23** | **11** | **450** |

<details>
<summary>Results by rule (55 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 1 | 0 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 0 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 1 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 2 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 1 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 1 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 1 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 1 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 2 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 2 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 2 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 2 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 7 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 32 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 32 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 28 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 28 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 28 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 28 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 28 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 9 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 5 |
| [`NEST-MONGOOSE-001`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.providers.ts#L78-L87) | 0 | 0 | 0 | 11 |
| [`NEST-MONGOOSE-002`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose.module.ts#L35-L44) | 0 | 0 | 0 | 9 |
| [`NEST-MONGOOSE-004`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/mongoose-core.module.ts#L105-L111) | 0 | 0 | 0 | 1 |
| [`NEST-MONGOOSE-005`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/common/mongoose.utils.ts#L9-L14) | 0 | 0 | 0 | 9 |
| [`NEST-MONGOOSE-006`](https://github.com/nestjs/mongoose/blob/49d389771c22e414dd96a574b0b0bf15c574cf93/lib/factories/definitions.factory.ts#L18-L23) | 0 | 0 | 0 | 22 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 36 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 36 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 36 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 36 |
| [`NEST-SCHED-001`](https://github.com/nestjs/schedule/blob/3c29c582c4ce17a080d0e9451f64a91c4ccb7cc1/lib/scheduler.orchestrator.ts#L133-L165) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 1 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 2 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 3 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/axios` 1.0.1 (rules cover 12.x), `@nestjs/cli` 9.3.0 (rules cover 12.x), `@nestjs/config` 2.3.1 (rules cover 12.x), `@nestjs/core` 9.3.9 (rules cover 12.x), `@nestjs/mongoose` 9.2.1 (rules cover 12.x), `@nestjs/schedule` 2.2.0 (rules cover 12.x), `@nestjs/testing` 9.3.9 (rules cover 12.x), `mongoose` 6.10.0 (rules cover 9.x), `supertest` 6.3.3 (rules cover 7.x).
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-amplify`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@types/cron`, `@types/express`, `@types/jest`, `@types/multer`, `@types/node`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `alchemy-sdk`, `cross-env`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `ethers`, `jest`, `prettier`, `reflect-metadata`, `rimraf`, `source-map-support`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `viem`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bancof/bancof-server.git
cd bancof-server
git checkout 99ac574455702c9aa80c24aea8451f68da81a7dd
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
