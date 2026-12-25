# EUDIPLO/eudiplo

The scan reported 9 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [EUDIPLO/eudiplo](https://github.com/EUDIPLO/eudiplo) |
| Commit | [`7f92788`](https://github.com/EUDIPLO/eudiplo/tree/7f9278897d4070c634302d085d757c658d96e0f2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,887 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 18,102 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 9 | Code Assist found that the code breaks the rule |
| Passed | 17,367 | The code follows the rule |
| Open | 647 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 79 | The rule does not concern this place or the installed version |
| **Total** | **18,102** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EUDIPLO__eudiplo.csv.gz](EUDIPLO__eudiplo.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 5 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 5 places</summary>

- [apps/backend/src/audit-log/audit.interceptor.ts:11](https://github.com/EUDIPLO/eudiplo/blob/7f9278897d4070c634302d085d757c658d96e0f2/apps/backend/src/audit-log/audit.interceptor.ts#L11)
- [apps/client/src/app/admin/admin-activity-logs/admin-activity-logs.component.ts:36](https://github.com/EUDIPLO/eudiplo/blob/7f9278897d4070c634302d085d757c658d96e0f2/apps/client/src/app/admin/admin-activity-logs/admin-activity-logs.component.ts#L36)
- [apps/client/src/app/app.component.ts:23](https://github.com/EUDIPLO/eudiplo/blob/7f9278897d4070c634302d085d757c658d96e0f2/apps/client/src/app/app.component.ts#L23)
- [apps/client/src/app/docs/current-docs-page.service.ts:3](https://github.com/EUDIPLO/eudiplo/blob/7f9278897d4070c634302d085d757c658d96e0f2/apps/client/src/app/docs/current-docs-page.service.ts#L3)
- [apps/client/src/app/session-management/session-management-list/session-management-list.component.ts:37](https://github.com/EUDIPLO/eudiplo/blob/7f9278897d4070c634302d085d757c658d96e0f2/apps/client/src/app/session-management/session-management-list/session-management-list.component.ts#L37)

</details>

### 2. Warning: `TYPEORM-011`, 4 places

| | |
|---|---|
| Rule | `TYPEORM-011` ([source](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535)) |
| Severity | Warning |
| Library | `typeorm` 1.1.4 |
| Review | Confirmed by reading the code |

**Problem.** DataSource.query() forwards the SQL text to the driver verbatim, so interpolated runtime values bypass parameter binding.

**Fix.** Use parameters: dataSource.query('SELECT * FROM users WHERE id = $1', [id]), or express the query with the query builder.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 591 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 53 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 3 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **647** | |

To see all 647 open checks, filter [EUDIPLO__eudiplo.csv.gz](EUDIPLO__eudiplo.csv.gz) by the outcome `Open`.

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 13,075 | 30 | 0 |
| `vitest` | 5.1.2 | 0 | 1,919 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 1,218 | 4 | 0 |
| `jose` | 6.3.1 | 0 | 535 | 164 | 16 |
| `typeorm` | 1.1.4 | 4 | 163 | 373 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 174 | 26 | 13 |
| `@nestjs/testing` | 12.7.2 | 0 | 83 | 0 | 0 |
| `rxjs` | 7.8.2 | 5 | 64 | 1 | 0 |
| `axios` | 1.22.0 | 0 | 37 | 0 | 19 |
| `@nestjs/config` | 12.1.1 | 0 | 47 | 4 | 0 |
| `pino` | 10.4.0 | 0 | 18 | 4 | 17 |
| `@aws-sdk/client-s3` | 3.1190.0 | 0 | 8 | 14 | 11 |
| `@nestjs/core` | 12.7.2 | 0 | 5 | 14 | 0 |
| `pg` | 8.23.1 | 0 | 6 | 5 | 1 |
| `@nestjs/event-emitter` | 12.0.3 | 0 | 8 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 0 | 5 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 2 | 2 |
| `react` | 19.3.1 | 0 | 2 | 0 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 1 | 0 |
| `express` | 5.3.0 | 0 | 1 | 0 | 0 |
| `multer` | 2.5.0 | 0 | 1 | 0 | 0 |
| `mysql2` | 3.26.7 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **9** | **17,367** | **647** | **79** |

<details>
<summary>Results by rule (110 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 2 | 6 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 6 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 1 | 0 | 8 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 3 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 3 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 8 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 12 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 7 | 0 | 5 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 11 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 37 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 4 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 89 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 2 | 0 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 12 | 2 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 21 | 16 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 41 | 9 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 432 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 50 | 0 | 0 |
| [`MULTER-001`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/package.json#L43-L45) | 0 | 1 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 1 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 5 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 16 | 1 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 16 | 1 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 15 | 2 | 0 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 8 | 0 | 0 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 3 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 3 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 3 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 2 | 2 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 5 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 83 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 37 | 26 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 73 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 60 | 0 | 13 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-006`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L63-L74) | 0 | 2 | 0 | 0 |
| [`NEST-VALIDATE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/standard-schema-validation.pipe.ts) | 0 | 1 | 0 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 1 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 5 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 5 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 1 | 4 | 0 |
| [`PINO-006`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 3 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 5 |
| [`PINO-008`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/proto.js#L85-L88) | 0 | 1 | 0 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 1 | 0 | 4 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 5 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 5 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 2 | 1 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 40 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 7 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 10 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 5 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1,554 | 10 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 7,443 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1,981 | 9 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2,096 | 11 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 43 | 0 |
| [`TYPEORM-008`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 2 | 0 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 150 | 0 |
| [`TYPEORM-010`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 2 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 4 | 16 | 119 | 0 |
| [`TYPEORM-012`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/query-runner/QueryRunner.ts#L131) | 0 | 0 | 56 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 146 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 644 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1,185 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 16 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 4 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 67 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 22 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 4 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 37 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 16 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 16 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 252 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 85 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 128 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 654 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/schedule`, `@nestjs/terminus`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 156 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-eslint/builder`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/material`, `@angular/platform-browser`, `@angular/router`, `@aws-sdk/client-kms`, `@aws-sdk/client-secrets-manager`, `@azure/identity`, `@azure/keyvault-secrets`, `@badgateway/oauth2-client`, `@biomejs/biome`, `@codedependant/semantic-release-docker`, `@docsearch/core`, `@docsearch/css`, `@docsearch/modal`, `@docsearch/sidepanel`, `@docusaurus/core`, `@docusaurus/faster`, `@docusaurus/module-type-aliases`, `@docusaurus/plugin-client-redirects`, `@docusaurus/plugin-content-docs`, `@docusaurus/preset-classic`, `@docusaurus/theme-mermaid`, `@docusaurus/tsconfig`, `@docusaurus/types`, `@eslint/js`, `@fast-check/vitest`, `@fontsource-variable/inter`, `@hey-api/openapi-ts`, `@keycloak/keycloak-admin-client`, `@mdx-js/react`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@ngx-formly/core`, `@ngx-formly/material`, `@noble/curves`, `@noble/hashes`, `@openid4vc/oauth2`, `@openid4vc/openid4vci`, `@openid4vc/openid4vp`, `@openid4vc/utils`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/exporter-logs-otlp-proto`, `@opentelemetry/exporter-metrics-otlp-proto`, `@opentelemetry/exporter-trace-otlp-proto`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/semantic-conventions`, `@owf/cose`, `@owf/crypto`, `@owf/eudi-access-certificate`, `@owf/eudi-attestation-schema`, `@owf/eudi-lote`, `@owf/eudi-tl`, `@owf/identity-common`, `@owf/jose`, `@owf/mdoc`, `@owf/openid-federation`, `@owf/token-status-list`, `@peculiar/asn1-schema`, `@peculiar/asn1-x509`, `@peculiar/x509`, `@playwright/test`, `@sd-jwt/core`, `@sd-jwt/sd-jwt-vc`, `@semantic-release/changelog`, `@semantic-release/exec`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@swc/cli`, `@swc/core`, `@testcontainers/postgresql`, `@types/bcrypt`, `@types/express`, `@types/multer`, `@types/node`, `@types/passport-jwt`, `@types/qrcode`, `@types/react`, `@types/supertest`, `@types/unzipper`, `@vitest/coverage-v8`, `@xmldom/xmldom`, `ajv`, `ajv-formats`, `angular-eslint`, `bcrypt`, `better-sqlite3`, `commander`, `cross-fetch`, `docusaurus-plugin-llms`, `dotenv`, `esbuild`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `fast-check`, `fflate`, `husky`, `istanbul-lib-instrument`, `joi`, `jsdom`, `jsonc-parser`, `karma`, `keycloak-js`, `knip`, `markdownlint-cli`, `material-icons`, `monaco-editor`, `monocart-coverage-reports`, `nestjs-otel`, `nestjs-pino`, `nestjs-zod`, `ngx-monaco-editor-v2`, `nock`, `passport-jwt`, `pino-http`, `pino-opentelemetry-transport`, `pino-pretty`, `pkcs11js`, `playwright-ng-schematics`, `prettier`, `prism-react-renderer`, `qrcode`, `re2js`, `reflect-metadata`, `semantic-release`, `source-map-support`, `testcontainers`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tslib`, `tsup`, `tsx`, `typescript`, `typescript-eslint`, `undici`, `unplugin-swc`, `unzipper`, `uuid`, `xadesjs`, `xpath`, `zone.js`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EUDIPLO/eudiplo.git
cd eudiplo
git checkout 7f9278897d4070c634302d085d757c658d96e0f2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
