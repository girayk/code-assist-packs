# multiversx/mx-sdk-nestjs

The scan reported 9 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [multiversx/mx-sdk-nestjs](https://github.com/multiversx/mx-sdk-nestjs) |
| Commit | [`36614c1`](https://github.com/multiversx/mx-sdk-nestjs/tree/36614c1fa8eec34762cffde8fc4c461436957852) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 254 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 71 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 9 | Code Assist found that the code breaks the rule |
| Passed | 32 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **71** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [multiversx__mx-sdk-nestjs.csv](multiversx__mx-sdk-nestjs.csv).

## Findings

### 1. Warning: `RXJS-011`, 9 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 9 places</summary>

- [packages/cache/src/interceptors/caching.interceptor.ts:4](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/cache/src/interceptors/caching.interceptor.ts#L4)
- [packages/http/src/interceptors/cleanup.interceptor.ts:3](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/http/src/interceptors/cleanup.interceptor.ts#L3)
- [packages/http/src/interceptors/exclude.fields.interceptor.ts:3](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/http/src/interceptors/exclude.fields.interceptor.ts#L3)
- [packages/http/src/interceptors/extract.interceptor.ts:3](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/http/src/interceptors/extract.interceptor.ts#L3)
- [packages/http/src/interceptors/fields.interceptor.ts:4](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/http/src/interceptors/fields.interceptor.ts#L4)
- [packages/http/src/interceptors/origin.interceptor.ts:3](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/http/src/interceptors/origin.interceptor.ts#L3)
- [packages/monitoring/src/interceptors/logging.interceptor.ts:3](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/monitoring/src/interceptors/logging.interceptor.ts#L3)
- [packages/monitoring/src/interceptors/request.cpu.time.interceptor.ts:3](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/monitoring/src/interceptors/request.cpu.time.interceptor.ts#L3)
- [packages/rabbitmq/src/interceptors/rabbitmq-consumer-monitoring.interceptor.ts:5](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/rabbitmq/src/interceptors/rabbitmq-consumer-monitoring.interceptor.ts#L5)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 23 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `IOREDIS-003` | [packages/cache/src/redis-cache/redis-cache.service.ts:1002](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/cache/src/redis-cache/redis-cache.service.ts#L1002) | Unresolved argument of ioredis#default |
| 2 | `IOREDIS-007` | [packages/cache/src/redis-cache/redis-cache.service.ts:1002](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/cache/src/redis-cache/redis-cache.service.ts#L1002) | Cannot verify ioredis#default lua |
| 3 | `IOREDIS-009` | [packages/cache/src/redlock/redlock.module.ts:72](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/cache/src/redlock/redlock.module.ts#L72) | Cannot verify ioredis#default protocol |
| 4 | `IOREDIS-009` | [packages/redis/src/redis.module.ts:49](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/redis/src/redis.module.ts#L49) | Cannot verify ioredis#default protocol |
| 5 | `IOREDIS-010` | [packages/cache/src/redlock/redlock.module.ts:72](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/cache/src/redlock/redlock.module.ts#L72) | Cannot verify ioredis#default sentinels |
| 6 | `IOREDIS-010` | [packages/redis/src/redis.module.ts:49](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/redis/src/redis.module.ts#L49) | Cannot verify ioredis#default sentinels |
| 7 | `IOREDIS-011` | [packages/cache/src/redlock/redlock.module.ts:72](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/cache/src/redlock/redlock.module.ts#L72) | Cannot verify ioredis#default name |
| 8 | `IOREDIS-011` | [packages/redis/src/redis.module.ts:49](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/redis/src/redis.module.ts#L49) | Cannot verify ioredis#default name |
| 9 | `IOREDIS-016` | [packages/cache/src/redlock/redlock.module.ts:72](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/cache/src/redlock/redlock.module.ts#L72) | Cannot verify ioredis#default retryStrategy |
| 10 | `IOREDIS-016` | [packages/redis/src/redis.module.ts:49](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/redis/src/redis.module.ts#L49) | Cannot verify ioredis#default retryStrategy |
| 11 | `IOREDIS-017` | [packages/cache/src/redlock/redlock.module.ts:72](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/cache/src/redlock/redlock.module.ts#L72) | Cannot verify ioredis#default maxRetriesPerRequest |
| 12 | `IOREDIS-017` | [packages/redis/src/redis.module.ts:49](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/redis/src/redis.module.ts#L49) | Cannot verify ioredis#default maxRetriesPerRequest |
| 13 | `IOREDIS-019` | [packages/cache/src/redlock/redlock.module.ts:72](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/cache/src/redlock/redlock.module.ts#L72) | Cannot verify ioredis#default himportFieldsets |
| 14 | `IOREDIS-019` | [packages/redis/src/redis.module.ts:49](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/redis/src/redis.module.ts#L49) | Cannot verify ioredis#default himportFieldsets |
| 15 | `JWT-003` | [packages/auth/src/jwt.authenticate.guard.ts:37](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/auth/src/jwt.authenticate.guard.ts#L37) | Unresolved argument of jsonwebtoken#verify |
| 16 | `JWT-004` | [packages/auth/src/jwt.authenticate.guard.ts:37](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/auth/src/jwt.authenticate.guard.ts#L37) | Unresolved argument of jsonwebtoken#verify |
| 17 | `JWT-009` | [packages/auth/src/jwt.authenticate.guard.ts:37](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/auth/src/jwt.authenticate.guard.ts#L37) | Cannot verify jsonwebtoken#verify algorithms |
| 18 | `JWT-010` | [packages/auth/src/jwt.authenticate.guard.ts:37](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/auth/src/jwt.authenticate.guard.ts#L37) | Cannot verify jsonwebtoken#verify nonce |
| 19 | `JWT-013` | [packages/auth/src/jwt.authenticate.guard.ts:37](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/auth/src/jwt.authenticate.guard.ts#L37) | Cannot verify jsonwebtoken#verify clockTimestamp |
| 20 | `JWT-014` | [packages/auth/src/jwt.authenticate.guard.ts:37](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/auth/src/jwt.authenticate.guard.ts#L37) | Cannot verify jsonwebtoken#verify allowInvalidAsymmetricKeyTypes |
| 21 | `JWT-016` | [packages/auth/src/jwt.authenticate.guard.ts:37](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/auth/src/jwt.authenticate.guard.ts#L37) | Cannot verify jsonwebtoken#verify algorithms |
| 22 | `JWT-017` | [packages/auth/src/jwt.authenticate.guard.ts:37](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/auth/src/jwt.authenticate.guard.ts#L37) | Cannot verify jsonwebtoken#verify ignoreExpiration, ignoreNotBefore |
| 23 | `NEST-LOG-001` | [packages/common/src/utils/logger.initializer.ts:5](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/common/src/utils/logger.initializer.ts#L5) | Unresolved argument of @nestjs/common#Logger.overrideLogger |
| 24 | `RXJS-008` | [packages/cache/src/interceptors/caching.interceptor.ts:56](https://github.com/multiversx/mx-sdk-nestjs/blob/36614c1fa8eec34762cffde8fc4c461436957852/packages/cache/src/interceptors/caching.interceptor.ts#L56) | A condition decides whether rxjs#throwError runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `ioredis` | 6.1.1 | 0 | 12 | 14 | 3 |
| `rxjs` | 7.8.2 | 9 | 5 | 1 | 0 |
| `axios` | 1.22.0 | 0 | 8 | 0 | 3 |
| `jsonwebtoken` | 9.0.3 | 0 | 1 | 8 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 5 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 0 |
| `@nestjs/config` | 12.1.1 | 0 | 0 | 0 | 0 |
| **Total** | | **9** | **32** | **24** | **6** |

<details>
<summary>Results by rule (35 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`IOREDIS-003`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L63-L72) | 0 | 0 | 1 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 2 | 0 | 0 |
| [`IOREDIS-007`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L63-L81) | 0 | 0 | 1 | 0 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 4 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 2 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 2 | 0 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 6 | 0 | 3 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 2 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 2 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`NEST-LOG-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/services/logger.service.ts#L304-L309) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 5 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 5 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 9 | 0 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/config` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@golevelup/nestjs-rabbitmq`, `@multiversx/sdk-core`, `@multiversx/sdk-native-auth-client`, `@multiversx/sdk-native-auth-server`, `@types/amqplib`, `@types/jest`, `@types/js-yaml`, `@types/jsonwebtoken`, `@types/node`, `@types/tiny-async-pool`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `agentkeepalive`, `ajv`, `axios-mock-adapter`, `bignumber.js`, `eslint`, `globals`, `jest`, `js-yaml`, `lerna`, `lru-cache`, `moment`, `nest-winston`, `prom-client`, `tiny-async-pool`, `ts-jest`, `ts-node`, `typescript`, `typescript-eslint`, `winston`, `winston-daily-rotate-file`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/multiversx/mx-sdk-nestjs.git
cd mx-sdk-nestjs
git checkout 36614c1fa8eec34762cffde8fc4c461436957852
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
