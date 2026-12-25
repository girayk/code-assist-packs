# KJ-devs/supportHelperv2

The scan reported 7 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [KJ-devs/supportHelperv2](https://github.com/KJ-devs/supportHelperv2), "AI-powered technical support platform with video capture SDK" |
| Commit | [`fcf7746`](https://github.com/KJ-devs/supportHelperv2/tree/fcf77461305785b4be602384369f845512589078) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 830 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5,808 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 7 | Code Assist found that the code breaks the rule |
| Passed | 51 | The code follows the rule |
| Open | 86 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5,664 | The rule does not concern this place or the installed version |
| **Total** | **5,808** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [KJ-devs__supportHelperv2.csv.gz](KJ-devs__supportHelperv2.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 7 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 6, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 7 places</summary>

- [apps/api/src/common/interceptors/logging.interceptor.ts:9](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/common/interceptors/logging.interceptor.ts#L9)
- [apps/api/src/common/interceptors/metrics.interceptor.ts:8](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/common/interceptors/metrics.interceptor.ts#L8)
- [apps/api/src/common/interceptors/rate-limit-logging.interceptor.ts:9](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/common/interceptors/rate-limit-logging.interceptor.ts#L9)
- [apps/api/src/common/interceptors/structured-logging.interceptor.ts:10](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/common/interceptors/structured-logging.interceptor.ts#L10)
- [apps/api/src/common/interceptors/transform.interceptor.ts:8](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/common/interceptors/transform.interceptor.ts#L8)
- [apps/api/src/modules/audit/audit.interceptor.ts:9](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/audit/audit.interceptor.ts#L9)
- [apps/api/src/modules/metrics/metrics.interceptor.ts:10](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/metrics/metrics.interceptor.ts#L10)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 82 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **86** | |

<details>
<summary>All 86 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/api/src/modules/media/s3.service.ts:58](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/media/s3.service.ts#L58) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [apps/api/src/modules/media/s3.service.ts:93](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/media/s3.service.ts#L93) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [apps/api/src/modules/media/s3.service.ts:116](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/media/s3.service.ts#L116) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 4 | `AWS-S3-004` | [apps/api/src/modules/media/s3.service.ts:136](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/media/s3.service.ts#L136) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 5 | `AWS-S3-004` | [apps/api/src/modules/media/s3.service.ts:161](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/media/s3.service.ts#L161) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 6 | `AWS-S3-004` | [apps/api/src/modules/tickets/sdk-tickets.controller.ts:301](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/tickets/sdk-tickets.controller.ts#L301) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 7 | `AWS-S3-004` | [apps/api/test/integration/s3.spec.ts:45](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/integration/s3.spec.ts#L45) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 8 | `AWS-S3-004` | [apps/api/test/integration/s3.spec.ts:57](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/integration/s3.spec.ts#L57) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 9 | `AWS-S3-004` | [apps/api/test/integration/s3.spec.ts:71](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/integration/s3.spec.ts#L71) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 10 | `AWS-S3-004` | [apps/api/test/integration/s3.spec.ts:81](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/integration/s3.spec.ts#L81) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 11 | `AWS-S3-004` | [apps/api/test/integration/s3.spec.ts:94](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/integration/s3.spec.ts#L94) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 12 | `AWS-S3-004` | [apps/api/test/integration/s3.spec.ts:103](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/integration/s3.spec.ts#L103) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 13 | `AWS-S3-004` | [apps/api/test/integration/s3.spec.ts:114](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/integration/s3.spec.ts#L114) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 14 | `AWS-S3-004` | [apps/api/test/integration/s3.spec.ts:132](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/integration/s3.spec.ts#L132) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 15 | `AWS-S3-004` | [apps/api/test/integration/s3.spec.ts:148](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/integration/s3.spec.ts#L148) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 16 | `AWS-S3-004` | [apps/worker/src/services/s3.service.ts:65](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L65) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 17 | `AWS-S3-004` | [apps/worker/src/services/s3.service.ts:108](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L108) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 18 | `AWS-S3-004` | [apps/worker/src/services/s3.service.ts:135](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L135) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 19 | `AWS-S3-004` | [apps/worker/src/services/s3.service.ts:160](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L160) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 20 | `AWS-S3-004` | [apps/worker/src/services/s3.service.ts:184](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L184) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 21 | `AWS-S3-004` | [apps/worker/src/services/s3.service.ts:202](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L202) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 22 | `AWS-S3-004` | [apps/worker/src/services/s3.service.ts:218](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L218) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 23 | `AWS-S3-004` | [apps/worker/src/services/s3.service.ts:232](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L232) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 24 | `AWS-S3-004` | [apps/worker/src/services/s3.service.ts:257](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L257) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 25 | `AWS-S3-004` | [apps/worker/src/services/s3.service.ts:295](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L295) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 26 | `AWS-S3-005` | [apps/api/src/modules/media/s3.service.ts:58](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/media/s3.service.ts#L58) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 27 | `AWS-S3-005` | [apps/api/src/modules/media/s3.service.ts:93](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/media/s3.service.ts#L93) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 28 | `AWS-S3-005` | [apps/api/src/modules/media/s3.service.ts:116](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/media/s3.service.ts#L116) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 29 | `AWS-S3-005` | [apps/api/src/modules/media/s3.service.ts:136](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/media/s3.service.ts#L136) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 30 | `AWS-S3-005` | [apps/api/src/modules/media/s3.service.ts:161](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/media/s3.service.ts#L161) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 31 | `AWS-S3-005` | [apps/api/src/modules/tickets/sdk-tickets.controller.ts:301](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/tickets/sdk-tickets.controller.ts#L301) | A condition decides whether @aws-sdk/client-s3#PutObjectCommand runs |
| 32 | `AWS-S3-005` | [apps/worker/src/services/s3.service.ts:65](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L65) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 33 | `AWS-S3-005` | [apps/worker/src/services/s3.service.ts:108](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L108) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 34 | `AWS-S3-005` | [apps/worker/src/services/s3.service.ts:135](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L135) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 35 | `AWS-S3-005` | [apps/worker/src/services/s3.service.ts:160](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L160) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 36 | `AWS-S3-005` | [apps/worker/src/services/s3.service.ts:184](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L184) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 37 | `AWS-S3-005` | [apps/worker/src/services/s3.service.ts:202](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L202) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 38 | `AWS-S3-005` | [apps/worker/src/services/s3.service.ts:218](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L218) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 39 | `AWS-S3-005` | [apps/worker/src/services/s3.service.ts:232](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L232) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 40 | `AWS-S3-005` | [apps/worker/src/services/s3.service.ts:295](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/services/s3.service.ts#L295) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 41 | `AWS-S3-007` | [apps/api/src/monitoring/health.service.ts:92](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/monitoring/health.service.ts#L92) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 42 | `AWS-S3-008` | [apps/api/src/monitoring/health.service.ts:92](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/monitoring/health.service.ts#L92) | A condition decides whether @aws-sdk/client-s3#S3Client runs |
| 43 | `JWT-002` | [apps/api/src/modules/github/services/github-app.service.ts:66](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/github/services/github-app.service.ts#L66) | Unresolved argument of jsonwebtoken#sign |
| 44 | `JWT-002` | [apps/api/test/e2e/integrations/fixtures/auth.fixture.ts:21](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/e2e/integrations/fixtures/auth.fixture.ts#L21) | Unresolved argument of jsonwebtoken#sign |
| 45 | `JWT-003` | [apps/api/src/modules/license/license.service.ts:57](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/license/license.service.ts#L57) | Unresolved argument of jsonwebtoken#verify |
| 46 | `JWT-003` | [apps/api/test/unit/services/github-app.service.spec.ts:89](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/unit/services/github-app.service.spec.ts#L89) | Unresolved argument of jsonwebtoken#verify |
| 47 | `JWT-003` | [apps/api/test/unit/services/github-app.service.spec.ts:119](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/test/unit/services/github-app.service.spec.ts#L119) | Unresolved argument of jsonwebtoken#verify |
| 48 | `PINO-007` | [apps/api/src/common/logger/pino-logger.service.ts:51](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/common/logger/pino-logger.service.ts#L51) | Cannot verify pino#default transport.targets |
| 49 | `PINO-007` | [apps/worker/src/common/logger/pino-logger.service.ts:75](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/worker/src/common/logger/pino-logger.service.ts#L75) | Cannot verify pino#default transport.targets |
| 50 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:129](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L129) | Unresolved argument of socket.io#Server |
| 51 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:133](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L133) | Unresolved argument of socket.io#Server |
| 52 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:139](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L139) | Unresolved argument of socket.io#Server |
| 53 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:149](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L149) | Unresolved argument of socket.io#Server |
| 54 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:159](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L159) | Unresolved argument of socket.io#Server |
| 55 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:175](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L175) | Unresolved argument of socket.io#Server |
| 56 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:186](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L186) | Unresolved argument of socket.io#Server |
| 57 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:195](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L195) | Unresolved argument of socket.io#Server |
| 58 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:210](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L210) | Unresolved argument of socket.io#Server |
| 59 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:220](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L220) | Unresolved argument of socket.io#Server |
| 60 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:229](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L229) | Unresolved argument of socket.io#Server |
| 61 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:238](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L238) | Unresolved argument of socket.io#Server |
| 62 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:248](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L248) | Unresolved argument of socket.io#Server |
| 63 | `SOCKETIO-001` | [apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts:257](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-tasks/agent-tasks.gateway.ts#L257) | Unresolved argument of socket.io#Server |
| 64 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:210](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L210) | Unresolved argument of socket.io#Server |
| 65 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:229](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L229) | Unresolved argument of socket.io#Server |
| 66 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:247](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L247) | Unresolved argument of socket.io#Server |
| 67 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:264](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L264) | Unresolved argument of socket.io#Server |
| 68 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:277](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L277) | Unresolved argument of socket.io#Server |
| 69 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:289](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L289) | Unresolved argument of socket.io#Server |
| 70 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:298](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L298) | Unresolved argument of socket.io#Server |
| 71 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:323](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L323) | Unresolved argument of socket.io#Server |
| 72 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:327](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L327) | Unresolved argument of socket.io#Server |
| 73 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:338](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L338) | Unresolved argument of socket.io#Server |
| 74 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:347](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L347) | Unresolved argument of socket.io#Server |
| 75 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:357](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L357) | Unresolved argument of socket.io#Server |
| 76 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:365](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L365) | Unresolved argument of socket.io#Server |
| 77 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:373](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L373) | Unresolved argument of socket.io#Server |
| 78 | `SOCKETIO-001` | [apps/api/src/modules/agent-v2/agent-v2.gateway.ts:381](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/agent-v2/agent-v2.gateway.ts#L381) | Unresolved argument of socket.io#Server |
| 79 | `SOCKETIO-001` | [apps/api/src/modules/tickets/tickets.gateway.ts:106](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/tickets/tickets.gateway.ts#L106) | Unresolved argument of socket.io#Server |
| 80 | `SOCKETIO-001` | [apps/api/src/modules/tickets/tickets.gateway.ts:112](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/tickets/tickets.gateway.ts#L112) | Unresolved argument of socket.io#Server |
| 81 | `SOCKETIO-001` | [apps/api/src/modules/tickets/tickets.gateway.ts:118](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/tickets/tickets.gateway.ts#L118) | Unresolved argument of socket.io#Server |
| 82 | `SOCKETIO-001` | [apps/api/src/modules/tickets/tickets.gateway.ts:124](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/tickets/tickets.gateway.ts#L124) | Unresolved argument of socket.io#Server |
| 83 | `SOCKETIO-001` | [apps/api/src/modules/tickets/tickets.gateway.ts:134](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/tickets/tickets.gateway.ts#L134) | Unresolved argument of socket.io#Server |
| 84 | `SOCKETIO-001` | [apps/api/src/modules/tickets/tickets.gateway.ts:144](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/tickets/tickets.gateway.ts#L144) | Unresolved argument of socket.io#Server |
| 85 | `SOCKETIO-001` | [apps/api/src/modules/tickets/tickets.gateway.ts:162](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/tickets/tickets.gateway.ts#L162) | Unresolved argument of socket.io#Server |
| 86 | `SOCKETIO-001` | [apps/api/src/modules/tickets/tickets.gateway.ts:177](https://github.com/KJ-devs/supportHelperv2/blob/fcf77461305785b4be602384369f845512589078/apps/api/src/modules/tickets/tickets.gateway.ts#L177) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 10.4.22 | 0 | 0 | 0 | 1,939 |
| `@testing-library/react` | 14.3.1 | 0 | 0 | 0 | 1,068 |
| `next` | 14.2.35 | 0 | 0 | 0 | 861 |
| `supertest` | 6.3.4 | 0 | 0 | 0 | 425 |
| `react` | 18.3.1 | 0 | 0 | 0 | 251 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 251 |
| `bullmq` | 5.66.5 | 0 | 0 | 0 | 208 |
| `@nestjs/testing` | 10.4.22 | 0 | 0 | 0 | 143 |
| `@nestjs/bullmq` | 10.2.3 | 0 | 0 | 0 | 84 |
| `@aws-sdk/client-s3` | 3.970.0 | 0 | 14 | 42 | 26 |
| `vitest` | 1.6.1 | 0 | 0 | 0 | 76 |
| `ioredis` | 5.9.2 | 0 | 0 | 0 | 66 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 42 |
| `jsonwebtoken` | 9.0.3 | 0 | 29 | 5 | 6 |
| `socket.io` | 4.8.3 | 0 | 0 | 37 | 0 |
| `@anthropic-ai/sdk` | 0.74.0 | 0 | 0 | 0 | 32 |
| `nodemailer` | 8.0.1 | 0 | 0 | 0 | 26 |
| `@nestjs/websockets` | 10.4.22 | 0 | 0 | 0 | 24 |
| `@nestjs/config` | 3.3.0 | 0 | 0 | 0 | 23 |
| `@nestjs/throttler` | 5.2.0 | 0 | 0 | 0 | 22 |
| `openai` | 4.104.0 | 0 | 0 | 0 | 22 |
| `@nestjs/event-emitter` | 2.1.1 | 0 | 0 | 0 | 15 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 14 |
| `pino` | 10.3.1 | 0 | 6 | 2 | 6 |
| `stripe` | 20.4.0 | 0 | 0 | 0 | 10 |
| `rxjs` | 7.8.2 | 7 | 2 | 0 | 0 |
| `@nestjs/jwt` | 10.2.0 | 0 | 0 | 0 | 8 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `@nestjs/cli` | 10.4.9 | 0 | 0 | 0 | 2 |
| `@nestjs/passport` | 10.0.3 | 0 | 0 | 0 | 2 |
| `@sentry/node` | 8.55.0 | 0 | 0 | 0 | 2 |
| `@nestjs/cache-manager` | 3.1.0 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 7.4.2 | 0 | 0 | 0 | 1 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| `resend` | 2.1.0 | 0 | 0 | 0 | 1 |
| `@tanstack/react-query` | 5.90.18 | 0 | 0 | 0 | 0 |
| `axios` | 1.13.2 | 0 | 0 | 0 | 0 |
| `next-auth` | 4.24.13 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 0 |
| `vue` | 3.5.27 | 0 | 0 | 0 | 0 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 0 |
| **Total** | | **7** | **51** | **86** | **5,664** |

<details>
<summary>Results by rule (212 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 4 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 4 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 6 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 6 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 6 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 6 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 25 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 9 | 15 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 21 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 5 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 5 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 34 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 34 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 34 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 34 |
| [`BULLMQ-009`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L437-L438) | 0 | 0 | 0 | 4 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 34 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 34 |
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
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 9 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 9 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 9 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 11 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 9 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 9 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 9 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 3 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 3 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 3 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 3 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 3 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 3 | 0 | 0 |
| [`NEST-CACHE-002`](https://github.com/nestjs/cache-manager/blob/5fa4afb2b4b9605a6fcba07162891556cf36e993/lib/cache.module.ts#L61-L73) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 2 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 3 |
| [`NEST-CONFIG-002`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/create-config-factory.util.ts#L10-L18) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 0 | 0 | 13 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 3 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 3 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 42 |
| [`NEST-DI-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 4 |
| [`NEST-DI-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L22-L35) | 0 | 0 | 0 | 4 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 376 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 376 |
| [`NEST-EVENT-001`](https://github.com/nestjs/event-emitter/blob/57ccfc93d42a8b059559e095202f8f10b1f57f42/lib/decorators/on-event.decorator.ts#L38-L51) | 0 | 0 | 0 | 15 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 66 |
| [`NEST-GUARD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L114-L123) | 0 | 0 | 0 | 1 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 1 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 6 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 1 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 0 | 0 | 2 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 148 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 148 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 148 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 148 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 148 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 139 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 42 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 109 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 0 | 3 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 3 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 2 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 4 |
| [`NEST-QUEUE-001`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.explorer.ts#L112-L113) | 0 | 0 | 0 | 14 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 0 | 39 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 0 | 0 | 29 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 0 | 0 | 2 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 5 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 1 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 0 | 3 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 0 | 3 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 0 | 3 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 0 | 3 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 12 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 131 |
| [`NEST-THROTTLE-002`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L31-L39) | 0 | 0 | 0 | 2 |
| [`NEST-THROTTLE-004`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.module.ts#L41-L68) | 0 | 0 | 0 | 2 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 0 | 0 | 9 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 0 | 0 | 9 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 4 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 9 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 3 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 3 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 9 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 278 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 0 | 28 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 278 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 58 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 0 | 29 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 0 | 26 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 0 | 0 | 1 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 0 | 1 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 0 | 31 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 0 | 29 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 0 | 34 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 29 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 28 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-006`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 3 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 2 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 8 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 8 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 6 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 2 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 2 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 2 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 2 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 2 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 2 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 2 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 6 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 6 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 6 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 6 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 6 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 6 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 6 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 3 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 3 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 91 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 3 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 150 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 1 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 0 | 1 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 2 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 7 | 0 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 0 | 1 |
| [`SENTRY-NODE-008`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/core/src/exports.ts#L190-L221) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 37 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 2 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 2 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 2 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 2 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 2 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 0 | 0 | 73 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 0 | 0 | 221 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 0 | 0 | 73 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 0 | 0 | 58 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 312 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 0 | 0 | 34 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 312 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 34 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 26 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 0 | 0 | 4 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 312 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 0 | 0 | 34 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 22 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 36 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 14 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 19 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 4 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 28 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 20 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 7 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 173 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.74.0 (rules cover 1.x), `@nestjs/bullmq` 10.2.3 (rules cover 12.x), `@nestjs/cache-manager` 3.1.0 (rules cover 12.x), `@nestjs/cli` 10.4.9 (rules cover 12.x), `@nestjs/config` 3.3.0 (rules cover 12.x), `@nestjs/core` 10.4.22 (rules cover 12.x), `@nestjs/event-emitter` 2.1.1 (rules cover 12.x), `@nestjs/jwt` 10.2.0 (rules cover 12.x), `@nestjs/passport` 10.0.3 (rules cover 12.x), `@nestjs/swagger` 7.4.2 (rules cover 12.x), `@nestjs/testing` 10.4.22 (rules cover 12.x), `@nestjs/throttler` 5.2.0 (rules cover 6.x), `@nestjs/websockets` 10.4.22 (rules cover 12.x), `@prisma/client` 5.22.0 (rules cover 7.x), `@sentry/node` 8.55.0 (rules cover 11.x), `@testing-library/react` 14.3.1 (rules cover 16.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `bullmq` 5.66.5 (rules cover 6.x), `helmet` 8.1.0 (rules cover 9.x), `ioredis` 5.9.2 (rules cover 6.x), `next` 14.2.35 (rules cover 16.x), `nodemailer` 8.0.1 (rules cover 10.x), `openai` 4.104.0 (rules cover 7.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `resend` 2.1.0 (rules cover 6.x), `stripe` 20.4.0 (rules cover 23.x), `supertest` 6.3.4 (rules cover 7.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 5.4.21 (rules cover 8.x), `vitest` 1.6.1 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `@tanstack/react-query`, `axios`, `next-auth`, `passport`, `vue` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 90 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/client-bedrock-runtime`, `@aws-sdk/s3-request-presigner`, `@ffmpeg-installer/ffmpeg`, `@ffprobe-installer/ffprobe`, `@google/generative-ai`, `@logtail/node`, `@logtail/winston`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@node-saml/node-saml`, `@notionhq/client`, `@octokit/rest`, `@octokit/webhooks`, `@playwright/test`, `@sentry/nextjs`, `@sentry/profiling-node`, `@slack/web-api`, `@testcontainers/postgresql`, `@testcontainers/redis`, `@testing-library/jest-dom`, `@types/bcrypt`, `@types/express`, `@types/fluent-ffmpeg`, `@types/jest`, `@types/jsonwebtoken`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport-jwt`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `autoprefixer`, `bcrypt`, `cache-manager`, `cache-manager-ioredis-yet`, `class-transformer`, `class-validator`, `dotenv`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `fluent-ffmpeg`, `jest`, `js-tiktoken`, `jsdom`, `lucide-react`, `meilisearch`, `nanoid`, `nestjs-pino`, `nestjs-zod`, `next-intl`, `openid-client`, `passport-custom`, `passport-jwt`, `pino-http`, `pino-pretty`, `postcss`, `posthog-js`, `posthog-node`, `prettier`, `prisma`, `prom-client`, `react-hot-toast`, `react-markdown`, `reflect-metadata`, `remark-gfm`, `rimraf`, `sharp`, `socket.io-client`, `source-map-support`, `terser`, `tesseract.js`, `testcontainers`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `turbo`, `typescript`, `uuid`, `vite-plugin-dts`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/KJ-devs/supportHelperv2.git
cd supportHelperv2
git checkout fcf77461305785b4be602384369f845512589078
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
