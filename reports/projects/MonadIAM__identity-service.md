# MonadIAM/identity-service

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [MonadIAM/identity-service](https://github.com/MonadIAM/identity-service), "IAM \| Identity & AuthN: account lifecycle, OAuth 2.0/OIDC, federated login, sessions and token rotation, 2FA, account recovery and reauthentication." |
| Commit | [`4b77845`](https://github.com/MonadIAM/identity-service/tree/4b778453ca222dcfc669f1067b52b4fd8c6f5e90) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 687 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,386 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 83 | The code follows the rule |
| Open | 69 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,233 | The rule does not concern this place or the installed version |
| **Total** | **1,386** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MonadIAM__identity-service.csv](MonadIAM__identity-service.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 1 place

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The place</summary>

- [src/common/interceptors/pending-token.interceptor.ts:7](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/interceptors/pending-token.interceptor.ts#L7)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 67 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **69** | |

<details>
<summary>All 69 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-005` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue debounce |
| 2 | `BULLMQ-005` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue debounce |
| 3 | `BULLMQ-006` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 4 | `BULLMQ-006` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 5 | `BULLMQ-007` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue priority |
| 6 | `BULLMQ-007` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue priority |
| 7 | `BULLMQ-008` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue repeat |
| 8 | `BULLMQ-008` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue repeat |
| 9 | `BULLMQ-016` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 10 | `BULLMQ-016` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 11 | `BULLMQ-017` | [src/context/infrastructure/queues/cleanup/queue.ts:31](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L31) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 12 | `BULLMQ-017` | [src/context/infrastructure/queues/cleanup/queue.ts:44](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/queues/cleanup/queue.ts#L44) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 13 | `IOREDIS-009` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default protocol |
| 14 | `IOREDIS-009` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default protocol |
| 15 | `IOREDIS-009` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default protocol |
| 16 | `IOREDIS-009` | [src/context/infrastructure/scripts/issue-code.integration.spec.ts:28](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/issue-code.integration.spec.ts#L28) | Cannot verify ioredis#default protocol |
| 17 | `IOREDIS-009` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default protocol |
| 18 | `IOREDIS-009` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default protocol |
| 19 | `IOREDIS-009` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default protocol |
| 20 | `IOREDIS-010` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default sentinels |
| 21 | `IOREDIS-010` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default sentinels |
| 22 | `IOREDIS-010` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default sentinels |
| 23 | `IOREDIS-010` | [src/context/infrastructure/scripts/issue-code.integration.spec.ts:28](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/issue-code.integration.spec.ts#L28) | Cannot verify ioredis#default sentinels |
| 24 | `IOREDIS-010` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default sentinels |
| 25 | `IOREDIS-010` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default sentinels |
| 26 | `IOREDIS-010` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default sentinels |
| 27 | `IOREDIS-011` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default name |
| 28 | `IOREDIS-011` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default name |
| 29 | `IOREDIS-011` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default name |
| 30 | `IOREDIS-011` | [src/context/infrastructure/scripts/issue-code.integration.spec.ts:28](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/issue-code.integration.spec.ts#L28) | Cannot verify ioredis#default name |
| 31 | `IOREDIS-011` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default name |
| 32 | `IOREDIS-011` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default name |
| 33 | `IOREDIS-011` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default name |
| 34 | `IOREDIS-016` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default retryStrategy |
| 35 | `IOREDIS-016` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default retryStrategy |
| 36 | `IOREDIS-016` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default retryStrategy |
| 37 | `IOREDIS-016` | [src/context/infrastructure/scripts/issue-code.integration.spec.ts:28](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/issue-code.integration.spec.ts#L28) | Cannot verify ioredis#default retryStrategy |
| 38 | `IOREDIS-016` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default retryStrategy |
| 39 | `IOREDIS-016` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default retryStrategy |
| 40 | `IOREDIS-016` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default retryStrategy |
| 41 | `IOREDIS-017` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default maxRetriesPerRequest |
| 42 | `IOREDIS-017` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default maxRetriesPerRequest |
| 43 | `IOREDIS-017` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default maxRetriesPerRequest |
| 44 | `IOREDIS-017` | [src/context/infrastructure/scripts/issue-code.integration.spec.ts:28](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/issue-code.integration.spec.ts#L28) | Cannot verify ioredis#default maxRetriesPerRequest |
| 45 | `IOREDIS-017` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default maxRetriesPerRequest |
| 46 | `IOREDIS-017` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default maxRetriesPerRequest |
| 47 | `IOREDIS-017` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default maxRetriesPerRequest |
| 48 | `IOREDIS-019` | [src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts:13](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-invalidate.integration.spec.ts#L13) | Cannot verify ioredis#default himportFieldsets |
| 49 | `IOREDIS-019` | [src/context/infrastructure/scripts/access-cache-read.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-read.integration.spec.ts#L16) | Cannot verify ioredis#default himportFieldsets |
| 50 | `IOREDIS-019` | [src/context/infrastructure/scripts/access-cache-write.integration.spec.ts:16](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/access-cache-write.integration.spec.ts#L16) | Cannot verify ioredis#default himportFieldsets |
| 51 | `IOREDIS-019` | [src/context/infrastructure/scripts/issue-code.integration.spec.ts:28](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/context/infrastructure/scripts/issue-code.integration.spec.ts#L28) | Cannot verify ioredis#default himportFieldsets |
| 52 | `IOREDIS-019` | [src/infrastructure/redis/redis.module.ts:17](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L17) | Cannot verify ioredis#default himportFieldsets |
| 53 | `IOREDIS-019` | [src/infrastructure/redis/redis.module.ts:26](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L26) | Cannot verify ioredis#default himportFieldsets |
| 54 | `IOREDIS-019` | [src/infrastructure/redis/redis.module.ts:35](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/redis/redis.module.ts#L35) | Cannot verify ioredis#default himportFieldsets |
| 55 | `JOSE-003` | [src/common/services/jwt.service.unit.spec.ts:43](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.unit.spec.ts#L43) | Unresolved argument of jose#CompactSign |
| 56 | `JOSE-005` | [src/common/services/jwt.service.unit.spec.ts:126](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.unit.spec.ts#L126) | Unresolved argument of jose#decodeJwt |
| 57 | `JOSE-005` | [src/common/services/jwt.service.unit.spec.ts:148](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.unit.spec.ts#L148) | Unresolved argument of jose#decodeJwt |
| 58 | `JOSE-005` | [src/common/services/jwt.service.unit.spec.ts:166](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.unit.spec.ts#L166) | Unresolved argument of jose#decodeJwt |
| 59 | `JOSE-005` | [src/common/services/jwt.service.unit.spec.ts:232](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.unit.spec.ts#L232) | Unresolved argument of jose#decodeJwt |
| 60 | `JOSE-005` | [src/common/services/jwt.service.unit.spec.ts:249](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.unit.spec.ts#L249) | Unresolved argument of jose#decodeJwt |
| 61 | `JOSE-006` | [src/common/services/jwt.service.ts:114](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.ts#L114) | Cannot verify jose#createLocalJWKSet keys |
| 62 | `JOSE-006` | [src/common/services/jwt.service.ts:132](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.ts#L132) | Cannot verify jose#createLocalJWKSet keys |
| 63 | `JOSE-006` | [src/common/services/jwt.service.ts:156](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.ts#L156) | Cannot verify jose#createLocalJWKSet keys |
| 64 | `JOSE-006` | [src/common/services/jwt.service.unit.spec.ts:104](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.unit.spec.ts#L104) | Cannot verify jose#createLocalJWKSet keys |
| 65 | `JOSE-008` | [src/common/services/jwt.service.ts:271](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.ts#L271) | A condition decides whether jose#calculateJwkThumbprint runs |
| 66 | `JOSE-011` | [src/common/services/jwt.service.unit.spec.ts:128](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.unit.spec.ts#L128) | Unresolved argument of jose#SignJWT |
| 67 | `JOSE-011` | [src/common/services/jwt.service.unit.spec.ts:166](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.unit.spec.ts#L166) | Unresolved argument of jose#SignJWT |
| 68 | `JOSE-011` | [src/common/services/jwt.service.unit.spec.ts:232](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/common/services/jwt.service.unit.spec.ts#L232) | Unresolved argument of jose#SignJWT |
| 69 | `RXJS-007` | [src/infrastructure/kafka/server.ts:84](https://github.com/MonadIAM/identity-service/blob/4b778453ca222dcfc669f1067b52b4fd8c6f5e90/src/infrastructure/kafka/server.ts#L84) | A condition decides whether rxjs#lastValueFrom runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.2.8 | 0 | 0 | 0 | 1,202 |
| `ioredis` | 6.0.0 | 0 | 4 | 42 | 17 |
| `jose` | 6.2.10 | 0 | 20 | 14 | 0 |
| `rxjs` | 7.8.2 | 1 | 25 | 1 | 0 |
| `bullmq` | 6.2.0 | 0 | 1 | 12 | 0 |
| `@mikro-orm/core` | 7.1.13 | 0 | 12 | 0 | 0 |
| `kysely` | 0.29.5 | 0 | 12 | 0 | 0 |
| `@mikro-orm/postgresql` | 7.1.13 | 0 | 5 | 0 | 0 |
| `@nestjs/terminus` | 11.1.1 | 0 | 0 | 0 | 5 |
| `@nestjs/bullmq` | 11.0.5 | 0 | 0 | 0 | 3 |
| `@nestjs/config` | 4.0.4 | 0 | 0 | 0 | 3 |
| `@nestjs/throttler` | 6.5.0 | 0 | 3 | 0 | 0 |
| `@nestjs/swagger` | 11.4.7 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `pg` | 8.23.0 | 0 | 1 | 0 | 0 |
| `@mikro-orm/nestjs` | 7.0.2 | 0 | 0 | 0 | 0 |
| `@nestjs/microservices` | 11.2.8 | 0 | 0 | 0 | 0 |
| `@nestjs/platform-fastify` | 11.2.8 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 6.1.3 | 0 | 0 | 0 | 0 |
| `fastify` | 5.12.7 | 0 | 0 | 0 | 0 |
| `pino` | 10.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **83** | **69** | **1,233** |

<details>
<summary>Results by rule (75 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-001`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 2 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 2 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 2 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 2 | 0 |
| [`IOREDIS-004`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/package.json#L88-L90) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 7 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 7 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 7 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 14 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 1 | 7 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 1 | 7 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 1 | 7 | 0 |
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 1 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 5 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 4 | 0 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 2 | 3 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 13 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 5 | 0 | 0 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 1 | 0 | 0 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 10 | 0 | 0 |
| [`MIKRO-002`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/package.json#L69-L71) | 0 | 1 | 0 | 0 |
| [`MIKRO-006`](https://github.com/mikro-orm/mikro-orm/blob/7dcd1b2d820af61c60ef1932e942f5a921889c46/packages/core/src/metadata/EntitySchema.ts#L97-L116) | 0 | 11 | 0 | 0 |
| [`MIKRO-PG-001`](https://github.com/mikro-orm/mikro-orm/blob/027c7b75992d0cc0eca66dff9688f4fd816e0ce7/packages/postgresql/src/PostgreSqlMikroORM.ts#L52-L62) | 0 | 5 | 0 | 0 |
| [`NEST-ASYNC-CONTEXT-001`](https://nodejs.org/docs/latest-v22.x/api/async_context.html#asynclocalstoragerunstore-callback-args) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 6 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 6 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CONTEXT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/execution-context-host.ts#L38-L55) | 0 | 0 | 0 | 3 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 23 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 0 | 10 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 1 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 287 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 287 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 22 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 22 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 22 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 0 | 5 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 29 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 29 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 29 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 29 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 29 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 122 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 23 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 52 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 19 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-005`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/document-builder.ts#L219-L235) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 107 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 0 | 1 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 0 | 0 | 1 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 15 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 26 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-003`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/package.json#L23-L25) | 0 | 1 | 0 | 0 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 4 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 4 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 14 | 1 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 2 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 1 | 0 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/bullmq` 11.0.5 (rules cover 12.x), `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/config` 4.0.4 (rules cover 12.x), `@nestjs/core` 11.2.8 (rules cover 12.x), `@nestjs/microservices` 11.2.8 (rules cover 12.x), `@nestjs/platform-fastify` 11.2.8 (rules cover 12.x), `@nestjs/schedule` 6.1.3 (rules cover 12.x), `@nestjs/swagger` 11.4.7 (rules cover 12.x), `@nestjs/terminus` 11.1.1 (rules cover 12.x).
- **No matching code.** The rules for `@mikro-orm/nestjs`, `fastify`, `pino` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 66 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@confluentinc/kafka-javascript`, `@confluentinc/schemaregistry`, `@fastify/cookie`, `@fastify/cors`, `@fastify/helmet`, `@fastify/otel`, `@fastify/static`, `@grpc/grpc-js`, `@jest/globals`, `@libpg-query/parser`, `@mikro-orm/cli`, `@mikro-orm/entity-generator`, `@mikro-orm/migrations`, `@mikro-orm/seeder`, `@monadiam/shared`, `@nest-lab/throttler-storage-redis`, `@nestjs/common`, `@node-rs/argon2`, `@opentelemetry/api`, `@opentelemetry/auto-instrumentations-node`, `@opentelemetry/core`, `@opentelemetry/exporter-metrics-otlp-grpc`, `@opentelemetry/exporter-trace-otlp-grpc`, `@opentelemetry/resources`, `@opentelemetry/sdk-metrics`, `@opentelemetry/sdk-node`, `@opentelemetry/sdk-trace`, `@opentelemetry/semantic-conventions`, `@scalar/fastify-api-reference`, `@testcontainers/postgresql`, `@types/har-format`, `@types/ms`, `@types/node`, `@types/pg`, `@typescript-eslint/parser`, `@willsoto/nestjs-prometheus`, `ajv-formats`, `argon2`, `bullmq-otel`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-import-x`, `eslint-plugin-prettier`, `globals`, `jest`, `knip`, `libphonenumber-js`, `ms`, `nestjs-i18n`, `nestjs-pino`, `otpauth`, `pino-loki`, `pino-pretty`, `piscina`, `prettier`, `prom-client`, `reflect-metadata`, `testcontainers`, `ts-jest`, `tsx`, `typescript`, `typescript-eslint`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MonadIAM/identity-service.git
cd identity-service
git checkout 4b778453ca222dcfc669f1067b52b4fd8c6f5e90
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
