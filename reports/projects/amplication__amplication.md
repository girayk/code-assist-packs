# amplication/amplication

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [amplication/amplication](https://github.com/amplication/amplication) |
| Commit | [`7656495`](https://github.com/amplication/amplication/tree/7656495d27f0dceff89657590c3f14149e45c7a6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,335 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,631 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 21 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,608 | The rule does not concern this place or the installed version |
| **Total** | **2,631** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [amplication__amplication.csv.gz](amplication__amplication.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.1 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [packages/data-service-generator-catalog/src/interceptors/aclFilterResponse.interceptor.ts:8](https://github.com/amplication/amplication/blob/7656495d27f0dceff89657590c3f14149e45c7a6/packages/data-service-generator-catalog/src/interceptors/aclFilterResponse.interceptor.ts#L8)
- [packages/gpt-gateway/src/interceptors/aclFilterResponse.interceptor.ts:8](https://github.com/amplication/amplication/blob/7656495d27f0dceff89657590c3f14149e45c7a6/packages/gpt-gateway/src/interceptors/aclFilterResponse.interceptor.ts#L8)

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 16.14.0, 18.3.1 | 0 | 0 | 0 | 1,584 |
| `@nestjs/core` | 9.4.3 | 0 | 0 | 0 | 450 |
| `@nestjs/graphql` | 10.2.1 | 0 | 0 | 0 | 150 |
| `supertest` | 4.0.2 | 0 | 0 | 0 | 122 |
| `@nestjs/testing` | 9.4.3 | 0 | 0 | 0 | 87 |
| `@prisma/client` | 5.20.0 | 0 | 0 | 0 | 71 |
| `graphql` | 15.5.0, 15.6.1, 16.9.0 | 0 | 0 | 0 | 40 |
| `axios` | 1.7.9 | 0 | 20 | 0 | 11 |
| `@nestjs/config` | 2.3.4 | 0 | 0 | 0 | 24 |
| `@nestjs/jwt` | 10.2.0 | 0 | 0 | 0 | 14 |
| `date-fns` | 2.30.0 | 0 | 0 | 0 | 12 |
| `ioredis` | 5.4.1 | 0 | 0 | 0 | 9 |
| `@nestjs/swagger` | 6.3.0 | 0 | 0 | 0 | 6 |
| `openai` | 4.67.1 | 0 | 0 | 0 | 6 |
| `@nestjs/passport` | 9.0.3 | 0 | 0 | 0 | 5 |
| `express` | 4.21.0 | 0 | 0 | 0 | 5 |
| `@nestjs/serve-static` | 3.0.1 | 0 | 0 | 0 | 4 |
| `react-dom` | 16.14.0, 18.3.1 | 0 | 0 | 0 | 3 |
| `vite` | 4.5.5 | 0 | 0 | 0 | 3 |
| `rxjs` | 7.8.1 | 2 | 0 | 0 | 0 |
| `@testing-library/react` | 11.2.7, 14.0.0 | 0 | 0 | 0 | 1 |
| `jsonwebtoken` | 9.0.2 | 0 | 1 | 0 | 0 |
| `passport` | 0.5.3 | 0 | 0 | 0 | 1 |
| `@nestjs/cli` | 9.5.0 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 9.4.3 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 13.2.0 | 0 | 0 | 0 | 0 |
| `yup` | 0.32.11 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **21** | **0** | **2,608** |

<details>
<summary>Results by rule (107 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 7 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 0 | 2 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 6 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 4 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 0 | 5 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 3 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 19 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 19 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 8 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 8 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 8 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 7 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 2 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 2 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 39 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 39 |
| [`NEST-FILTER-001`](https://docs.nestjs.com/exception-filters) | 0 | 0 | 0 | 46 |
| [`NEST-GQL-001`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/register-enum-type.factory.ts#L50-L66) | 0 | 0 | 0 | 55 |
| [`NEST-GQL-002`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80) | 0 | 0 | 0 | 4 |
| [`NEST-GQL-003`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/type-factories/create-union-type.factory.ts#L58-L80) | 0 | 0 | 0 | 4 |
| [`NEST-GQL-004`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/decorators/resolve-field.decorator.ts#L100-L115) | 0 | 0 | 0 | 73 |
| [`NEST-GQL-005`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L109-L127) | 0 | 0 | 0 | 10 |
| [`NEST-GQL-006`](https://github.com/nestjs/graphql/blob/2aa74f24ba581bff9cd2a37b3a991aead9bdb317/packages/graphql/lib/graphql.module.ts#L129-L148) | 0 | 0 | 0 | 4 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 79 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 48 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 4 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 4 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 2 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 4 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 25 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 25 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 25 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 25 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 25 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 14 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 7 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 3 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 5 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 5 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 5 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 4 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 6 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 6 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 6 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 6 |
| [`NEST-STATIC-001`](https://github.com/nestjs/serve-static/blob/e54128c564de4f7e318312222338409dfbd0b7aa/lib/serve-static.module.ts#L45-L55) | 0 | 0 | 0 | 4 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 85 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 5 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 2 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 2 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 0 | 0 | 1 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 10 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 10 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 10 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 10 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 10 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 10 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 10 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 5 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 4 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 59 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 110 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 94 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 3 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 186 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 200 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 921 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 0 | 2 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 0 | 2 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 15 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 56 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 17 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 0 | 0 | 33 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`VITE-001`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-002`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/docs/guide/api-javascript.md#L301-L320) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 9.5.0 (rules cover 12.x), `@nestjs/config` 2.3.4 (rules cover 12.x), `@nestjs/core` 9.4.3 (rules cover 12.x), `@nestjs/graphql` 10.2.1 (rules cover 14.x), `@nestjs/jwt` 10.2.0 (rules cover 12.x), `@nestjs/microservices` 9.4.3 (rules cover 12.x), `@nestjs/passport` 9.0.3 (rules cover 12.x), `@nestjs/serve-static` 3.0.1 (rules cover 12.x), `@nestjs/swagger` 6.3.0 (rules cover 12.x), `@nestjs/testing` 9.4.3 (rules cover 12.x), `@prisma/client` 5.20.0 (rules cover 7.x), `@testing-library/react` 11.2.7, 14.0.0 (rules cover 16.x), `@testing-library/user-event` 13.2.0 (rules cover 14.x), `date-fns` 2.30.0 (rules cover 4.x), `express` 4.21.0 (rules cover 5.x), `graphql` 15.5.0, 15.6.1, 16.9.0 (rules cover 17.x), `ioredis` 5.4.1 (rules cover 6.x), `openai` 4.67.1 (rules cover 7.x), `passport` 0.5.3 (rules cover 0.x), `react` 16.14.0, 18.3.1 (rules cover 19.x), `react-dom` 16.14.0, 18.3.1 (rules cover 19.x), `supertest` 4.0.2 (rules cover 7.x), `vite` 4.5.5 (rules cover 8.x), `yup` 0.32.11 (rules cover 1.x).
- **Version not found.** The lock file does not show a usable version of `@apollo/server`, `@nestjs/cli`, `@nestjs/config`, `@nestjs/core`, `@nestjs/graphql`, `@nestjs/jwt`, `@nestjs/passport`, `@nestjs/serve-static`, `@nestjs/swagger`, `@nestjs/testing`, `@prisma/client`, `@vitejs/plugin-react`, `axios`, `express`, `graphql`, `passport`, `react`, `react-dom`, `rxjs`, `supertest`, `vite`, so their rules did not run.
- **No rule pack.** 308 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@amplication/ast-types`, `@amplication/csharp-ast`, `@amplication/opentelemetry-nestjs`, `@amplication/react-compound-timer`, `@apollo/client`, `@aws-sdk/client-codecommit`, `@aws-sdk/client-ecr`, `@aws-sdk/client-marketplace-entitlement-service`, `@aws-sdk/client-marketplace-metering`, `@babel/core`, `@babel/parser`, `@babel/preset-react`, `@babel/preset-typescript`, `@babel/types`, `@codebrew/nestjs-storage`, `@emotion/react`, `@emotion/styled`, `@gitbeaker/rest`, `@graphql-codegen/cli`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-codegen/typescript-react-apollo`, `@lcov-viewer/cli`, `@material-ui/core`, `@monaco-editor/react`, `@mrleebo/prisma-ast`, `@mui/material`, `@mui/system`, `@mui/x-charts`, `@mui/x-data-grid-generator`, `@mui/x-tree-view`, `@nestjs/apollo`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@novu/node`, `@novu/notification-center`, `@nrwl/js`, `@nrwl/node`, `@nrwl/nx-cloud`, `@nrwl/webpack`, `@nrwl/workspace`, `@ntegral/nestjs-sendgrid`, `@nx-tools/nx-container`, `@nx/devkit`, `@nx/eslint-plugin`, `@nx/express`, `@nx/jest`, `@nx/js`, `@nx/linter`, `@nx/nest`, `@nx/node`, `@nx/react`, `@nx/storybook`, `@nx/vite`, `@nx/web`, `@nx/webpack`, `@nx/workspace`, `@oclif/command`, `@oclif/config`, `@oclif/dev-cli`, `@oclif/plugin-help`, `@octokit/auth-app`, `@octokit/core`, `@octokit/openapi-types`, `@octokit/rest`, `@opentelemetry/id-generator-aws-xray`, `@pmmmwh/react-refresh-webpack-plugin`, `@primer/react`, `@react-hook/resize-observer`, `@segment/analytics-node`, `@sendgrid/mail`, `@stigg/node-server-sdk`, `@stigg/react-sdk`, `@storybook/addon-controls`, `@storybook/addon-essentials`, `@storybook/addon-interactions`, `@storybook/core-server`, `@storybook/jest`, `@storybook/react`, `@storybook/react-vite`, `@storybook/test-runner`, `@storybook/testing-library`, `@svgr/webpack`, `@swc/cli`, `@swc/core`, `@swc/helpers`, `@testing-library/jest-dom`, `@types/adm-zip`, `@types/bcrypt`, `@types/chroma-js`, `@types/dockerode`, `@types/download`, `@types/eventsource`, `@types/express`, `@types/fs-extra`, `@types/glob`, `@types/graphql-type-json`, `@types/graphql-upload`, `@types/jest`, `@types/json-schema`, `@types/jsonwebtoken`, `@types/lodash`, `@types/minimatch`, `@types/node`, `@types/node-fetch`, `@types/normalize-path`, `@types/pacote`, `@types/passport`, `@types/passport-github`, `@types/passport-github2`, `@types/passport-http`, `@types/passport-jwt`, `@types/pluralize`, `@types/prettier`, `@types/query-string`, `@types/react`, `@types/react-color`, `@types/react-dom`, `@types/react-router-dom`, `@types/react-tracking`, `@types/react-transition-group`, `@types/replace-ext`, `@types/semver`, `@types/supertest`, `@types/tar-stream`, `@types/triple-beam`, `@types/url-join`, `@types/uuid`, `@types/validator`, `@types/yargs`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `adm-zip`, `ajv`, `ajv-errors`, `apollo-server-express`, `apollo-upload-client`, `assert`, `ast-types`, `auth0`, `aws-rum-web`, `aws-sdk-client-mock`, `azure-devops-node-api`, `babel-jest`, `base-64`, `bcrypt`, `camel-case`, `chalk`, `chroma-js`, `class-transformer`, `class-validator`, `classnames`, `cli-ux`, `copy-webpack-plugin`, `core-js`, `cross-fetch`, `crypto-js`, `css-loader`, `cuid`, `decimal.js`, `deepdash`, `deepdash-es`, `dir-compare`, `docker-compose`, `docker-names`, `dockerode`, `dotenv`, `download`, `elkjs`, `eslint`, `eslint-config-oclif`, `eslint-config-oclif-typescript`, `eslint-config-prettier`, `eslint-import-resolver-lerna`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-perfectionist`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-storybook`, `events`, `eventsource`, `express-openid-connect`, `fast-glob`, `formik`, `fs-extra`, `generate-package-json-webpack-plugin`, `get-port`, `get-stream`, `glob`, `google-libphonenumber`, `graphql-kafkajs-subscriptions`, `graphql-subscriptions`, `graphql-type-json`, `graphql-upload`, `graphql-ws`, `html-webpack-plugin`, `husky`, `jest`, `jest-diff`, `jest-environment-jsdom`, `jest-environment-node`, `jest-mock-extended`, `json-schema`, `json-schema-to-typescript`, `jsonc-eslint-parser`, `kafkajs`, `lint-staged`, `lodash`, `logform`, `lottie-react`, `minimatch`, `nest-access-control`, `nest-morgan`, `nest-winston`, `nestjs-paginate`, `nestjs-request-context`, `node-fetch`, `node-jose`, `normalize-path`, `npm-run-all`, `nx`, `nx-cloud`, `octokit`, `opentelemetry-instrumentation-kafkajs`, `ora`, `pacote`, `param-case`, `pascal-case`, `passport-github2`, `passport-http`, `passport-jwt`, `path-browserify`, `php-serialize`, `pluralize`, `prettier`, `prisma`, `prisma-schema-dsl`, `prisma-schema-dsl-types`, `query-string`, `ra-data-graphql-amplication`, `react-admin`, `react-animate-height`, `react-beautiful-dnd`, `react-canvas-confetti`, `react-color`, `react-command-palette`, `react-data-grid`, `react-device-detect`, `react-dnd`, `react-dnd-html5-backend`, `react-draggable`, `react-dropzone`, `react-helmet`, `react-hotkeys`, `react-hotkeys-hook`, `react-is`, `react-lazylog`, `react-query`, `react-refresh`, `react-router-dom`, `react-scripts`, `react-select`, `react-teleporter`, `react-tracking`, `react-transition-group`, `react-use-localstorage`, `react-xarrows`, `reactflow`, `recast`, `reflect-metadata`, `regenerator-runtime`, `replace-ext`, `rimraf`, `rooks`, `sass`, `semver`, `sentence-case`, `simple-git`, `skeleton-screen-css`, `sleep-promise`, `source-map-support`, `style-loader`, `tar-stream`, `triple-beam`, `ts-jest`, `ts-loader`, `ts-morph`, `ts-node`, `tsconfig-paths`, `tslib`, `type-fest`, `typescript`, `url-join`, `url-loader`, `use-debounce`, `util`, `uuid`, `validator`, `web-vitals`, `webpack`, `winston`, `winston-cloud-logging`, `winston-transport`, `yaml`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/amplication/amplication.git
cd amplication
git checkout 7656495d27f0dceff89657590c3f14149e45c7a6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
