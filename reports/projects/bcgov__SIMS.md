# bcgov/SIMS

The scan reported no problems. 160 of the 11,058 checks stayed open.

| | |
|---|---|
| Project | [bcgov/SIMS](https://github.com/bcgov/SIMS) |
| Commit | [`a23de7b`](https://github.com/bcgov/SIMS/tree/a23de7b2b45913e9fc5e4e1364a8900ae523dc19) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,718 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11,058 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 10,744 | The code follows the rule |
| Open | 160 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 154 | The rule does not concern this place or the installed version |
| **Total** | **11,058** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bcgov__SIMS.csv.gz](bcgov__SIMS.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 83 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 45 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 18 | Another function builds it. |
| A configuration value cannot be read | 8 | For example, a function builds the configuration. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The application object cannot be followed | 1 | Code Assist could not connect this code to the place where the application starts. |
| **Total** | **160** | |

<details>
<summary>All 160 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [sources/packages/backend/libs/integrations/src/object-storage/object-storage.service.ts:41](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/integrations/src/object-storage/object-storage.service.ts#L41) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [sources/packages/backend/libs/integrations/src/object-storage/object-storage.service.ts:61](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/integrations/src/object-storage/object-storage.service.ts#L61) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-005` | [sources/packages/backend/libs/integrations/src/object-storage/object-storage.service.ts:41](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/integrations/src/object-storage/object-storage.service.ts#L41) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 4 | `AWS-S3-005` | [sources/packages/backend/libs/integrations/src/object-storage/object-storage.service.ts:61](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/integrations/src/object-storage/object-storage.service.ts#L61) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 5 | `AXIOS-006` | [sources/packages/forms/src/formio-api.ts:40](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/forms/src/formio-api.ts#L40) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 6 | `AXIOS-007` | [sources/packages/forms/src/formio-api.ts:60](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/forms/src/formio-api.ts#L60) | Cannot verify axios#default.put baseUrl, withXsrfToken |
| 7 | `AXIOS-007` | [sources/packages/forms/src/formio-api.ts:79](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/forms/src/formio-api.ts#L79) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 8 | `AXIOS-009` | [sources/packages/forms/src/formio-api.ts:40](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/forms/src/formio-api.ts#L40) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 9 | `AXIOS-010` | [sources/packages/forms/src/formio-api.ts:60](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/forms/src/formio-api.ts#L60) | Cannot verify axios#default.put transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 10 | `AXIOS-010` | [sources/packages/forms/src/formio-api.ts:79](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/forms/src/formio-api.ts#L79) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 11 | `AXIOS-012` | [sources/packages/forms/src/formio-api.ts:40](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/forms/src/formio-api.ts#L40) | Cannot verify axios#default.get validateStatus |
| 12 | `AXIOS-013` | [sources/packages/forms/src/formio-api.ts:60](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/forms/src/formio-api.ts#L60) | Cannot verify axios#default.put validateStatus |
| 13 | `AXIOS-013` | [sources/packages/forms/src/formio-api.ts:79](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/forms/src/formio-api.ts#L79) | Cannot verify axios#default.post validateStatus |
| 14 | `BULLMQ-005` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:223](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L223) | Cannot verify bullmq#Queue debounce |
| 15 | `BULLMQ-005` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:276](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L276) | Cannot verify bullmq#Queue debounce |
| 16 | `BULLMQ-005` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:303](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L303) | Cannot verify bullmq#Queue debounce |
| 17 | `BULLMQ-005` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:330](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L330) | Cannot verify bullmq#Queue debounce |
| 18 | `BULLMQ-005` | [sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts:122](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts#L122) | Cannot verify bullmq#Queue debounce |
| 19 | `BULLMQ-006` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:223](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L223) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 20 | `BULLMQ-006` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:276](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L276) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 21 | `BULLMQ-006` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:303](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L303) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 22 | `BULLMQ-006` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:330](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L330) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 23 | `BULLMQ-006` | [sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts:122](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts#L122) | Cannot verify bullmq#Queue failParentOnFailure, continueParentOnFailure, ignoreDependencyOnFailure |
| 24 | `BULLMQ-007` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:223](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L223) | Cannot verify bullmq#Queue priority |
| 25 | `BULLMQ-007` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:276](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L276) | Cannot verify bullmq#Queue priority |
| 26 | `BULLMQ-007` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:303](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L303) | Cannot verify bullmq#Queue priority |
| 27 | `BULLMQ-007` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:330](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L330) | Cannot verify bullmq#Queue priority |
| 28 | `BULLMQ-007` | [sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts:122](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts#L122) | Cannot verify bullmq#Queue priority |
| 29 | `BULLMQ-008` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:223](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L223) | Cannot verify bullmq#Queue repeat |
| 30 | `BULLMQ-008` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:276](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L276) | Cannot verify bullmq#Queue repeat |
| 31 | `BULLMQ-008` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:303](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L303) | Cannot verify bullmq#Queue repeat |
| 32 | `BULLMQ-008` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:330](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L330) | Cannot verify bullmq#Queue repeat |
| 33 | `BULLMQ-008` | [sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts:122](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts#L122) | Cannot verify bullmq#Queue repeat |
| 34 | `BULLMQ-016` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:223](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L223) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 35 | `BULLMQ-016` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:276](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L276) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 36 | `BULLMQ-016` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:303](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L303) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 37 | `BULLMQ-016` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:330](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L330) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 38 | `BULLMQ-016` | [sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts:122](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts#L122) | Cannot verify bullmq#Queue continueParentOnFailure, ignoreDependencyOnFailure |
| 39 | `BULLMQ-017` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:223](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L223) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 40 | `BULLMQ-017` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:276](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L276) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 41 | `BULLMQ-017` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:303](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L303) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 42 | `BULLMQ-017` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:330](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L330) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 43 | `BULLMQ-017` | [sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts:122](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts#L122) | Cannot verify bullmq#Queue ignoreDependencyOnFailure |
| 44 | `NEST-DI-006` | [sources/packages/backend/apps/load-test-gateway/src/auth/guards/jwt-auth.guard.ts:13](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/guards/jwt-auth.guard.ts#L13) | Unsupported or implicit key |
| 45 | `NEST-DI-006` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/application-submission/application-submission.controller.ts:22](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/application-submission/application-submission.controller.ts#L22) | Unresolved registration path declaration:sources/packages/backend/apps/load-test-gateway/src/services/application-submission/application-submission.service.ts#A |
| 46 | `NEST-DI-006` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:9](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L9) | Unresolved registration path declaration:sources/packages/backend/apps/load-test-gateway/src/services/workflow/workflow-data-load.service.ts#WorkflowDataLoadSer |
| 47 | `NEST-DI-006` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:10](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L10) | Unsupported or implicit key |
| 48 | `NEST-DI-006` | [sources/packages/backend/apps/load-test-gateway/src/services/application-submission/application-submission.service.ts:111](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/services/application-submission/application-submission.service.ts#L111) | Unsupported or implicit key |
| 49 | `NEST-DI-006` | [sources/packages/backend/apps/load-test-gateway/src/services/workflow/workflow-data-load.service.ts:30](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/services/workflow/workflow-data-load.service.ts#L30) | Unsupported or implicit key |
| 50 | `NEST-DI-006` | [sources/packages/backend/libs/auth/src/services/keycloak/keycloak.service.ts:29](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/auth/src/services/keycloak/keycloak.service.ts#L29) | Unsupported or implicit key |
| 51 | `NEST-DI-006` | [sources/packages/backend/libs/sims-db/src/orm-cache-manager.ts:15](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/orm-cache-manager.ts#L15) | Unsupported or implicit key |
| 52 | `NEST-DI-006` | [sources/packages/backend/libs/utilities/src/logger/logger.service.ts:12](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/utilities/src/logger/logger.service.ts#L12) | unavailable value INQUIRER at sources/packages/backend/libs/utilities/src/logger/logger.service.ts:12 |
| 53 | `NEST-DI-009` | [sources/packages/backend/apps/load-test-gateway/src/auth/guards/jwt-auth.guard.ts:13](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/guards/jwt-auth.guard.ts#L13) | Unsupported or implicit key |
| 54 | `NEST-DI-009` | [sources/packages/backend/libs/utilities/src/logger/logger.service.ts:12](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/utilities/src/logger/logger.service.ts#L12) | unavailable value INQUIRER at sources/packages/backend/libs/utilities/src/logger/logger.service.ts:12 |
| 55 | `NEST-GLOBAL-001` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:20](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L20) | Unresolved shared registration |
| 56 | `NEST-GLOBAL-001` | [sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts:35](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts#L35) | Unresolved shared token |
| 57 | `NEST-GLOBAL-002` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:20](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L20) | Unresolved shared registration |
| 58 | `NEST-GLOBAL-002` | [sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts:35](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts#L35) | Unresolved shared token |
| 59 | `NEST-GLOBAL-003` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:20](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L20) | Unresolved shared registration |
| 60 | `NEST-GLOBAL-003` | [sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts:35](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts#L35) | Unresolved shared token |
| 61 | `NEST-HEALTH-006` | [sources/packages/backend/apps/workers/src/zeebe/zeebe-health-indicator.ts:52](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/workers/src/zeebe/zeebe-health-indicator.ts#L52) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 62 | `NEST-HEALTH-006` | [sources/packages/backend/apps/workers/src/zeebe/zeebe-health-indicator.ts:59](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/workers/src/zeebe/zeebe-health-indicator.ts#L59) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |
| 63 | `NEST-INT-001` | [sources/packages/backend/apps/api/src/route-controllers/education-program-offering/education-program-offering.institutions.controller.ts:522](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/route-controllers/education-program-offering/education-program-offering.institutions.controller.ts#L522) | Unresolved callable member intercept |
| 64 | `NEST-INT-001` | [sources/packages/backend/apps/api/src/route-controllers/student-scholastic-standings/student-scholastic-standings.institutions.controller.ts:185](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/route-controllers/student-scholastic-standings/student-scholastic-standings.institutions.controller.ts#L185) | Unresolved callable member intercept |
| 65 | `NEST-INT-001` | [sources/packages/backend/apps/api/src/route-controllers/student/student.aest.controller.ts:171](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/route-controllers/student/student.aest.controller.ts#L171) | Unresolved callable member intercept |
| 66 | `NEST-INT-001` | [sources/packages/backend/apps/api/src/route-controllers/student/student.students.controller.ts:282](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/route-controllers/student/student.students.controller.ts#L282) | Unresolved callable member intercept |
| 67 | `NEST-JWT-001` | [sources/packages/backend/apps/api/src/route-controllers/user/user.aest.controller.ts:118](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/route-controllers/user/user.aest.controller.ts#L118) | Unresolved payload or options |
| 68 | `NEST-MOD-001` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L16) | Unresolved import marker |
| 69 | `NEST-MOD-001` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L16) | Unresolved import marker |
| 70 | `NEST-MOD-001` | [sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts:8](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts#L8) | Unresolved import marker |
| 71 | `NEST-MOD-001` | [sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts:23](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts#L23) | Unresolved import marker |
| 72 | `NEST-MOD-001` | [sources/packages/backend/libs/sims-db/src/database.module.ts:9](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L9) | Unresolved import marker |
| 73 | `NEST-MOD-001` | [sources/packages/backend/libs/sims-db/src/database.module.ts:14](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L14) | Unresolved import marker |
| 74 | `NEST-MOD-002` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L16) | Unresolved import marker |
| 75 | `NEST-MOD-002` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L16) | Unresolved import marker |
| 76 | `NEST-MOD-002` | [sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts:8](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts#L8) | Unresolved import marker |
| 77 | `NEST-MOD-002` | [sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts:23](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts#L23) | Unresolved import marker |
| 78 | `NEST-MOD-002` | [sources/packages/backend/libs/sims-db/src/database.module.ts:9](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L9) | Unresolved import marker |
| 79 | `NEST-MOD-002` | [sources/packages/backend/libs/sims-db/src/database.module.ts:14](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L14) | Unresolved import marker |
| 80 | `NEST-MOD-003` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L16) | Unresolved import marker |
| 81 | `NEST-MOD-003` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L16) | Unresolved import marker |
| 82 | `NEST-MOD-003` | [sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts:8](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts#L8) | Unresolved import marker |
| 83 | `NEST-MOD-003` | [sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts:23](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts#L23) | Unresolved import marker |
| 84 | `NEST-MOD-003` | [sources/packages/backend/libs/sims-db/src/database.module.ts:9](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L9) | Unresolved import marker |
| 85 | `NEST-MOD-003` | [sources/packages/backend/libs/sims-db/src/database.module.ts:14](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L14) | Unresolved import marker |
| 86 | `NEST-MOD-004` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L16) | Unresolved collection entry |
| 87 | `NEST-MOD-004` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L16) | Unresolved collection entry |
| 88 | `NEST-MOD-004` | [sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts:8](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts#L8) | Unresolved collection entry |
| 89 | `NEST-MOD-004` | [sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts:23](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts#L23) | Unresolved collection entry |
| 90 | `NEST-MOD-004` | [sources/packages/backend/libs/sims-db/src/database.module.ts:9](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L9) | Unresolved collection entry |
| 91 | `NEST-MOD-004` | [sources/packages/backend/libs/sims-db/src/database.module.ts:14](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L14) | Unresolved collection entry |
| 92 | `NEST-MOD-005` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L16) | Unresolved collection entry |
| 93 | `NEST-MOD-005` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L16) | Unresolved collection entry |
| 94 | `NEST-MOD-005` | [sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts:8](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts#L8) | Unresolved collection entry |
| 95 | `NEST-MOD-005` | [sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts:23](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts#L23) | Unresolved collection entry |
| 96 | `NEST-MOD-005` | [sources/packages/backend/libs/sims-db/src/database.module.ts:9](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L9) | Unresolved collection entry |
| 97 | `NEST-MOD-005` | [sources/packages/backend/libs/sims-db/src/database.module.ts:14](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L14) | Unresolved collection entry |
| 98 | `NEST-MOD-008` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:25](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L25) | Unresolved collection entry |
| 99 | `NEST-MOD-008` | [sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts:12](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts#L12) | Unresolved collection entry |
| 100 | `NEST-MOD-008` | [sources/packages/backend/libs/sims-db/src/database.module.ts:17](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L17) | Unresolved collection entry |
| 101 | `NEST-MOD-009` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts:25](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-auth.module.ts#L25) | Unresolved local export token |
| 102 | `NEST-MOD-009` | [sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts:12](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test-http/load-test-http.module.ts#L12) | Unresolved local export token |
| 103 | `NEST-MOD-009` | [sources/packages/backend/libs/sims-db/src/database.module.ts:17](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/sims-db/src/database.module.ts#L17) | Unresolved local export token |
| 104 | `NEST-OAS-006` | [sources/packages/backend/apps/api/src/main.ts:84](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/main.ts#L84) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 105 | `NEST-OAS-006` | [sources/packages/backend/apps/api/src/main.ts:90](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/main.ts#L90) | A condition decides whether @nestjs/swagger#SwaggerModule.setup runs |
| 106 | `NEST-PASSPORT-001` | [sources/packages/backend/apps/api/src/auth/jwt.strategy.ts:23](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/jwt.strategy.ts#L23) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 107 | `NEST-PASSPORT-001` | [sources/packages/backend/apps/load-test-gateway/src/auth/load-test-jwt-strategy.ts:11](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/load-test-jwt-strategy.ts#L11) | Unresolved argument of @nestjs/passport#PassportStrategy |
| 108 | `NEST-PIPE-002` | [sources/packages/backend/apps/load-test-gateway/src/main.ts:24](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/main.ts#L24) | Unresolved callable member transform |
| 109 | `NEST-PIPE-003` | [sources/packages/backend/apps/api/src/route-controllers/confirmation-of-enrollment/confirmation-of-enrollment.institutions.controller.ts:100](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/route-controllers/confirmation-of-enrollment/confirmation-of-enrollment.institutions.controller.ts#L100) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 110 | `NEST-PIPE-003` | [sources/packages/backend/apps/api/src/route-controllers/confirmation-of-enrollment/confirmation-of-enrollment.institutions.controller.ts:358](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/route-controllers/confirmation-of-enrollment/confirmation-of-enrollment.institutions.controller.ts#L358) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 111 | `NEST-PIPE-003` | [sources/packages/backend/apps/api/src/route-controllers/designation-agreement/designation-agreement.aest.controller.ts:98](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/route-controllers/designation-agreement/designation-agreement.aest.controller.ts#L98) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 112 | `NEST-PIPE-003` | [sources/packages/backend/apps/api/src/route-controllers/dynamic-form-configuration/dynamic-form-configuration.controller.ts:54](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/route-controllers/dynamic-form-configuration/dynamic-form-configuration.controller.ts#L54) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 113 | `NEST-PIPE-003` | [sources/packages/backend/apps/api/src/route-controllers/system-lookup-configuration/system-lookup-configuration.controller.ts:40](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/route-controllers/system-lookup-configuration/system-lookup-configuration.controller.ts#L40) | Unresolved argument of @nestjs/common#ParseEnumPipe |
| 114 | `NEST-PRV-001` | [sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts:35](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/load-test.module.ts#L35) | Unresolved registration token |
| 115 | `NEST-QUEUE-004` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:31](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L31) | Unresolved token in InjectQueue |
| 116 | `NEST-QUEUE-004` | [sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts:33](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/queue-consumers/src/services/workflow/workflow-enqueuer.service.ts#L33) | Unresolved token in InjectQueue |
| 117 | `NEST-QUEUE-004` | [sources/packages/backend/libs/integrations/src/t4a/t4a-enqueuer.processing.service.ts:19](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/integrations/src/t4a/t4a-enqueuer.processing.service.ts#L19) | Unresolved token in InjectQueue |
| 118 | `NEST-QUEUE-004` | [sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts:25](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/services/src/student-file/student-file.shared.service.ts#L25) | Unresolved token in InjectQueue |
| 119 | `NEST-QUEUE-005` | [sources/packages/backend/libs/services/src/queue/queue.module.ts:27](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/libs/services/src/queue/queue.module.ts#L27) | Unresolved argument of @nestjs/bullmq#BullModule.registerQueueAsync |
| 120 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/active-user.guard.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/active-user.guard.ts#L16) | Unresolved argument of @nestjs/core#Reflector |
| 121 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/authorized-parties.guard.ts:22](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/authorized-parties.guard.ts#L22) | Unresolved argument of @nestjs/core#Reflector |
| 122 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/groups.guard.ts:23](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/groups.guard.ts#L23) | Unresolved argument of @nestjs/core#Reflector |
| 123 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/institution/institution-admin.guard.ts:14](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/institution/institution-admin.guard.ts#L14) | Unresolved argument of @nestjs/core#Reflector |
| 124 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/institution/institution-bc-public.guard.ts:20](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/institution/institution-bc-public.guard.ts#L20) | Unresolved argument of @nestjs/core#Reflector |
| 125 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/institution/institution-location.guard.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/institution/institution-location.guard.ts#L16) | Unresolved argument of @nestjs/core#Reflector |
| 126 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/institution/institution-student-data-access.guard.ts:25](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/institution/institution-student-data-access.guard.ts#L25) | Unresolved argument of @nestjs/core#Reflector |
| 127 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/jwt-auth.guard.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/jwt-auth.guard.ts#L18) | Unresolved argument of @nestjs/core#Reflector |
| 128 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/maintenance-mode.guard.ts:28](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/maintenance-mode.guard.ts#L28) | Unresolved argument of @nestjs/core#Reflector |
| 129 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/requires-user-account.guard.ts:23](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/requires-user-account.guard.ts#L23) | Unresolved argument of @nestjs/core#Reflector |
| 130 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/requires-user-account.guard.ts:32](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/requires-user-account.guard.ts#L32) | Unresolved argument of @nestjs/core#Reflector |
| 131 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/roles.guard.ts:16](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/roles.guard.ts#L16) | Unresolved argument of @nestjs/core#Reflector |
| 132 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/student/requires-student-account.guard.ts:21](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/student/requires-student-account.guard.ts#L21) | Unresolved argument of @nestjs/core#Reflector |
| 133 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/api/src/auth/guards/student/sin-validation.guard.ts:28](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/student/sin-validation.guard.ts#L28) | Unresolved argument of @nestjs/core#Reflector |
| 134 | `NEST-REFLECTOR-001` | [sources/packages/backend/apps/load-test-gateway/src/auth/guards/jwt-auth.guard.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/auth/guards/jwt-auth.guard.ts#L18) | Unresolved argument of @nestjs/core#Reflector |
| 135 | `NEST-REFLECTOR-002` | [sources/packages/backend/apps/api/src/auth/guards/client-route-throttler.guard.ts:75](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/api/src/auth/guards/client-route-throttler.guard.ts#L75) | Unresolved argument of @nestjs/core#Reflector |
| 136 | `NEST-RESP-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved application route settings |
| 137 | `NEST-RESP-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:33](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L33) | Unresolved application route settings |
| 138 | `NEST-RESP-002` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved application route settings |
| 139 | `NEST-RESP-002` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:33](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L33) | Unresolved application route settings |
| 140 | `NEST-ROUTE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved application route settings |
| 141 | `NEST-ROUTE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:33](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L33) | Unresolved application route settings |
| 142 | `NEST-ROUTE-002` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved application route settings |
| 143 | `NEST-ROUTE-002` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:33](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L33) | Unresolved application route settings |
| 144 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 145 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 146 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 147 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 148 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 149 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 150 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 151 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 152 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 153 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 154 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 155 | `NEST-THROTTLE-001` | [sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts:18](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/load-test-gateway/src/route-controllers/workflow/workflow-assessment-submission.controller.ts#L18) | Unresolved numeric registration |
| 156 | `RXJS-007` | [sources/packages/backend/apps/workers/src/zeebe/zeebe-transport-strategy.ts:97](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/backend/apps/workers/src/zeebe/zeebe-transport-strategy.ts#L97) | A condition decides whether rxjs#lastValueFrom runs |
| 157 | `VUE-005` | [sources/packages/web/src/main.ts:46](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/web/src/main.ts#L46) | Unresolved argument of vue#createApp |
| 158 | `VUE-007` | [sources/packages/web/src/main.ts:46](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/web/src/main.ts#L46) | Unresolved argument of vue#createApp |
| 159 | `VUE-007` | [sources/packages/web/src/main.ts:46](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/web/src/main.ts#L46) | Unresolved argument of vue#createApp |
| 160 | `VUE-007` | [sources/packages/web/src/main.ts:46](https://github.com/bcgov/SIMS/blob/a23de7b2b45913e9fc5e4e1364a8900ae523dc19/sources/packages/web/src/main.ts#L46) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 10,383 | 0 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 234 | 0 | 0 |
| `@nestjs/core` | 12.6.3 | 0 | 65 | 88 | 0 |
| `typeorm` | 0.3.31 | 0 | 0 | 0 | 143 |
| `vue` | 3.5.47 | 0 | 29 | 4 | 0 |
| `bullmq` | 6.7.13 | 0 | 0 | 30 | 0 |
| `axios` | 1.22.0 | 0 | 5 | 9 | 1 |
| `helmet` | 9.0.0 | 0 | 9 | 0 | 5 |
| `@nestjs/testing` | 12.6.3 | 0 | 12 | 0 | 0 |
| `@nestjs/throttler` | 6.8.0 | 0 | 0 | 12 | 0 |
| `@aws-sdk/client-s3` | 3.1189.0 | 0 | 1 | 4 | 3 |
| `@nestjs/bullmq` | 12.0.2 | 0 | 1 | 5 | 0 |
| `@nestjs/jwt` | 12.0.5 | 0 | 2 | 1 | 2 |
| `@nestjs/axios` | 12.0.2 | 0 | 2 | 0 | 0 |
| `@nestjs/passport` | 12.0.2 | 0 | 0 | 2 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 0 | 2 | 0 |
| `@nestjs/terminus` | 12.2.1 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 1 | 0 |
| `@nestjs/microservices` | 12.6.3 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `ioredis` | 5.11.1 | 0 | 0 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **10,744** | **160** | **154** |

<details>
<summary>Results by rule (91 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 2 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 2 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 2 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 0 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 5 | 0 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 5 | 0 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 5 | 0 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 5 | 0 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 5 | 0 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 5 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`NEST-AXIOS-001`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L33-L41) | 0 | 2 | 0 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 2 | 0 | 0 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 3 | 9 | 0 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 10 | 2 | 0 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 2 | 0 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 2 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 2 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 4 | 0 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 1 | 0 |
| [`NEST-JWT-002`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L19-L25) | 0 | 2 | 0 | 0 |
| [`NEST-JWT-006`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L215-L233) | 0 | 0 | 0 | 2 |
| [`NEST-LIFE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application-context.ts#L376-L380) | 0 | 1 | 0 | 0 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 6 | 6 | 0 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 6 | 6 | 0 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 6 | 6 | 0 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 6 | 6 | 0 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 6 | 6 | 0 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 9 | 0 | 0 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 2 | 0 | 0 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 4 | 3 | 0 |
| [`NEST-MOD-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L492-L508) | 0 | 0 | 3 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 2 | 0 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 2 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/parse-enum.pipe.ts#L43-L51) | 0 | 0 | 5 | 0 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 1 | 1 | 0 |
| [`NEST-QUEUE-004`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L194-L209) | 0 | 0 | 4 | 0 |
| [`NEST-QUEUE-005`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.providers.ts#L141-L164) | 0 | 0 | 1 | 0 |
| [`NEST-QUEUE-006`](https://github.com/nestjs/bull/blob/e1161aa41c204d583d8d4869a6234efc942464c8/packages/bullmq/lib/bull.module.ts#L114-L141) | 0 | 1 | 0 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 15 | 0 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 1 | 0 |
| [`NEST-RESP-001`](https://docs.nestjs.com/controllers) | 0 | 0 | 2 | 0 |
| [`NEST-RESP-002`](https://docs.nestjs.com/http/server-sent-events) | 0 | 0 | 2 | 0 |
| [`NEST-ROUTE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/route-conflict-detector.ts#L287-L316) | 0 | 0 | 2 | 0 |
| [`NEST-ROUTE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/nest-application.ts#L244-L351) | 0 | 0 | 2 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 12 | 0 | 0 |
| [`NEST-THROTTLE-001`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.guard.ts#L328-L349) | 0 | 0 | 12 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 117 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 117 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 3 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 0 | 1 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 1,304 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 5,491 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1,304 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 2,284 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 0 | 99 |
| [`TYPEORM-009`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L844-L848) | 0 | 0 | 0 | 35 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 0 | 6 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 0 | 3 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 3 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 1 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 27 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ioredis` 5.11.1 (rules cover 6.x), `typeorm` 0.3.31 (rules cover 1.x).
- **No matching code.** The rules for `@nestjs/microservices`, `cookie-parser`, `pg`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 103 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/types`, `@bcgov/bc-sans`, `@bull-board/api`, `@bull-board/express`, `@bull-board/nestjs`, `@bull-board/ui`, `@camunda8/sdk`, `@eslint/js`, `@faker-js/faker`, `@formio/bootstrap`, `@formio/js`, `@fortawesome/fontawesome-free`, `@golevelup/nestjs-discovery`, `@golevelup/ts-jest`, `@jsonforms/core`, `@jsonforms/vue`, `@kubernetes/client-node`, `@mdi/font`, `@mdi/js`, `@nestjs/bull`, `@nestjs/bull-shared`, `@nestjs/common`, `@nestjs/mapped-types`, `@nestjs/platform-express`, `@nestjs/schematics`, `@suites/di.nestjs`, `@suites/doubles.jest`, `@suites/unit`, `@types/adm-zip`, `@types/clamscan`, `@types/cookie-parser`, `@types/express`, `@types/find-config`, `@types/jest`, `@types/k6`, `@types/multer`, `@types/node`, `@types/papaparse`, `@types/passport-jwt`, `@types/pg`, `@types/supertest`, `@types/unzipper`, `@vitejs/plugin-vue`, `@vue/eslint-config-typescript`, `ajv`, `ajv-errors`, `ajv-formats`, `bootstrap`, `bootstrap-icons`, `bull`, `clamscan`, `class-transformer`, `class-validator`, `copy-webpack-plugin`, `cron-parser`, `cross-env`, `dayjs`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-vue`, `express-basic-auth`, `find-config`, `fork-ts-checker-webpack-plugin`, `globals`, `http-status-codes`, `jest`, `jiti`, `jsonata`, `jwt-decode`, `keycloak-js`, `mitt`, `mockdate`, `papaparse`, `passport-jwt`, `prettier`, `prom-client`, `qs`, `reflect-metadata`, `sass`, `soap`, `ssh2-sftp-client`, `swagger-ui-express`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tsconfig-paths-webpack-plugin`, `tslib`, `tsx`, `typescript`, `typescript-eslint`, `unzipper`, `uuid`, `vite-plugin-vuetify`, `vue-router`, `vuetify`, `vuex`, `webpack`, `webpack-cli`, `webpack-glob-entries`, `webpack-node-externals`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bcgov/SIMS.git
cd SIMS
git checkout a23de7b2b45913e9fc5e4e1364a8900ae523dc19
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
