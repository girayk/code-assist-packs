# bcgov/nr-fom

The scan reported 9 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [bcgov/nr-fom](https://github.com/bcgov/nr-fom) |
| Commit | [`65e018d`](https://github.com/bcgov/nr-fom/tree/65e018d27aae7123c80bfcf7026bda7e5b48399e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 425 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 237 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 9 | Code Assist found that the code breaks the rule |
| Passed | 158 | The code follows the rule |
| Open | 62 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 8 | The rule does not concern this place or the installed version |
| **Total** | **237** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bcgov__nr-fom.csv](bcgov__nr-fom.csv).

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

- [admin/src/app/analytics-dashboard/analytics-dashboard-data.service.ts:5](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/admin/src/app/analytics-dashboard/analytics-dashboard-data.service.ts#L5)
- [admin/src/app/foms/fom-add-edit/fom-add-edit.component.ts:8](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/admin/src/app/foms/fom-add-edit/fom-add-edit.component.ts#L8)
- [admin/src/app/foms/fom-submission/fom-submission.component.ts:14](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/admin/src/app/foms/fom-submission/fom-submission.component.ts#L14)
- [admin/src/core/interceptors/http-error.interceptor.ts:4](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/admin/src/core/interceptors/http-error.interceptor.ts#L4)
- [admin/src/core/utils/auth-token-interceptor.ts:6](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/admin/src/core/utils/auth-token-interceptor.ts#L6)
- [public/src/app/applications/details-panel/details-panel.component.ts:20](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/public/src/app/applications/details-panel/details-panel.component.ts#L20)
- [public/src/app/footer/footer.component.ts:4](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/public/src/app/footer/footer.component.ts#L4)
- [public/src/core/interceptors/http-error.interceptor.ts:4](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/public/src/core/interceptors/http-error.interceptor.ts#L4)
- [public/src/core/services/url.service.ts:6](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/public/src/core/services/url.service.ts#L6)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 55 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **62** | |

<details>
<summary>All 62 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [api/src/app/modules/attachment/attachment.service.ts:72](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/attachment/attachment.service.ts#L72) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [api/src/app/modules/attachment/attachment.service.ts:209](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/attachment/attachment.service.ts#L209) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [api/src/app/modules/attachment/attachment.service.ts:222](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/attachment/attachment.service.ts#L222) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-005` | [api/src/app/modules/attachment/attachment.service.ts:72](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/attachment/attachment.service.ts#L72) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-005` | [api/src/app/modules/attachment/attachment.service.ts:209](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/attachment/attachment.service.ts#L209) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 6 | `AWS-S3-005` | [api/src/app/modules/attachment/attachment.service.ts:222](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/attachment/attachment.service.ts#L222) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 7 | `JWT-001` | [api/src/core/security/auth.service.spec.ts:75](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L75) | Unresolved argument of jsonwebtoken#sign |
| 8 | `JWT-001` | [api/src/core/security/auth.service.spec.ts:108](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L108) | Unresolved argument of jsonwebtoken#sign |
| 9 | `JWT-001` | [api/src/core/security/auth.service.spec.ts:139](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L139) | Unresolved argument of jsonwebtoken#sign |
| 10 | `JWT-002` | [api/src/core/security/auth.service.spec.ts:75](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L75) | Unresolved argument of jsonwebtoken#sign |
| 11 | `JWT-002` | [api/src/core/security/auth.service.spec.ts:108](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L108) | Unresolved argument of jsonwebtoken#sign |
| 12 | `JWT-002` | [api/src/core/security/auth.service.spec.ts:139](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L139) | Unresolved argument of jsonwebtoken#sign |
| 13 | `JWT-003` | [api/src/core/security/auth.service.ts:80](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.ts#L80) | Unresolved argument of jsonwebtoken#verify |
| 14 | `JWT-006` | [api/src/core/security/auth.service.spec.ts:75](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L75) | Cannot verify jsonwebtoken#sign expiresInSeconds |
| 15 | `JWT-006` | [api/src/core/security/auth.service.spec.ts:108](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L108) | Cannot verify jsonwebtoken#sign expiresInSeconds |
| 16 | `JWT-006` | [api/src/core/security/auth.service.spec.ts:139](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L139) | Cannot verify jsonwebtoken#sign expiresInSeconds |
| 17 | `JWT-007` | [api/src/core/security/auth.service.spec.ts:75](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L75) | Cannot verify jsonwebtoken#sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 18 | `JWT-007` | [api/src/core/security/auth.service.spec.ts:108](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L108) | Cannot verify jsonwebtoken#sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 19 | `JWT-007` | [api/src/core/security/auth.service.spec.ts:139](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L139) | Cannot verify jsonwebtoken#sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 20 | `JWT-008` | [api/src/core/security/auth.service.spec.ts:75](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L75) | Cannot verify jsonwebtoken#sign algorithm |
| 21 | `JWT-008` | [api/src/core/security/auth.service.spec.ts:108](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L108) | Cannot verify jsonwebtoken#sign algorithm |
| 22 | `JWT-008` | [api/src/core/security/auth.service.spec.ts:139](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L139) | Cannot verify jsonwebtoken#sign algorithm |
| 23 | `JWT-011` | [api/src/core/security/auth.service.spec.ts:75](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L75) | Cannot verify jsonwebtoken#sign noTimestamp |
| 24 | `JWT-011` | [api/src/core/security/auth.service.spec.ts:108](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L108) | Cannot verify jsonwebtoken#sign noTimestamp |
| 25 | `JWT-011` | [api/src/core/security/auth.service.spec.ts:139](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L139) | Cannot verify jsonwebtoken#sign noTimestamp |
| 26 | `JWT-012` | [api/src/core/security/auth.service.spec.ts:75](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L75) | Cannot verify jsonwebtoken#sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 27 | `JWT-012` | [api/src/core/security/auth.service.spec.ts:108](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L108) | Cannot verify jsonwebtoken#sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 28 | `JWT-012` | [api/src/core/security/auth.service.spec.ts:139](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L139) | Cannot verify jsonwebtoken#sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 29 | `JWT-015` | [api/src/core/security/auth.service.spec.ts:75](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L75) | Cannot verify jsonwebtoken#sign header |
| 30 | `JWT-015` | [api/src/core/security/auth.service.spec.ts:108](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L108) | Cannot verify jsonwebtoken#sign header |
| 31 | `JWT-015` | [api/src/core/security/auth.service.spec.ts:139](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.service.spec.ts#L139) | Cannot verify jsonwebtoken#sign header |
| 32 | `NEST-AXIOS-003` | [api/src/core/client-app-integration/client-app-integration.service.ts:45](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/client-app-integration/client-app-integration.service.ts#L45) | Unresolved argument of @nestjs/axios#HttpService |
| 33 | `NEST-CONFIG-005` | [api/src/app/modules/app-config/app-config.module.ts:13](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/app-config/app-config.module.ts#L13) | Unresolved argument of @nestjs/config#ConfigModule.forRoot |
| 34 | `NEST-INT-001` | [api/src/app/modules/attachment/attachment.controller.ts:53](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/attachment/attachment.controller.ts#L53) | Unresolved callable member intercept |
| 35 | `NEST-INT-001` | [api/src/app/modules/interaction/interaction.controller.ts:107](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/interaction/interaction.controller.ts#L107) | Unresolved callable member intercept |
| 36 | `NEST-INT-001` | [api/src/app/modules/interaction/interaction.controller.ts:151](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/interaction/interaction.controller.ts#L151) | Unresolved callable member intercept |
| 37 | `NEST-PIPE-001` | [api/src/app/modules/public-comment/public-comment.controller.ts:24](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/public-comment/public-comment.controller.ts#L24) | Unresolved callable member transform |
| 38 | `NEST-PIPE-002` | [api/src/main.ts:50](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/main.ts#L50) | Unproven argument context |
| 39 | `NEST-REFLECTOR-001` | [api/src/core/security/auth.guard.ts:92](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/security/auth.guard.ts#L92) | Unresolved argument of @nestjs/core#Reflector |
| 40 | `NEST-VALIDATE-002` | [api/src/app/modules/public-comment/public-comment.controller.ts:24](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/public-comment/public-comment.controller.ts#L24) | Unresolved argument of @nestjs/common#ValidationPipe |
| 41 | `NODEMAILER-003` | [api/src/core/mail/mail.config.ts:15](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/mail/mail.config.ts#L15) | Cannot verify nodemailer#default.createTransport SES.ses |
| 42 | `NODEMAILER-004` | [api/src/core/mail/mail.config.ts:15](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/mail/mail.config.ts#L15) | Cannot verify nodemailer#default.createTransport SES.sesClient |
| 43 | `NODEMAILER-007` | [api/src/core/mail/mail.config.ts:15](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/mail/mail.config.ts#L15) | Cannot verify nodemailer#default.createTransport pool |
| 44 | `NODEMAILER-008` | [api/src/core/mail/mail.config.ts:15](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/mail/mail.config.ts#L15) | Cannot verify nodemailer#default.createTransport sendmail, streamTransport, jsonTransport, SES |
| 45 | `NODEMAILER-009` | [api/src/core/mail/mail.config.ts:15](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/mail/mail.config.ts#L15) | Cannot verify nodemailer#default.createTransport secure |
| 46 | `NODEMAILER-010` | [api/src/core/mail/mail.config.ts:15](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/core/mail/mail.config.ts#L15) | Cannot verify nodemailer#default.createTransport tls |
| 47 | `RXJS-007` | [admin/src/app/foms/fom-add-edit/fom-add-edit.component.ts:313](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/admin/src/app/foms/fom-add-edit/fom-add-edit.component.ts#L313) | A condition decides whether rxjs#lastValueFrom runs |
| 48 | `RXJS-007` | [admin/src/app/foms/fom-add-edit/fom-add-edit.component.ts:321](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/admin/src/app/foms/fom-add-edit/fom-add-edit.component.ts#L321) | A condition decides whether rxjs#lastValueFrom runs |
| 49 | `RXJS-008` | [admin/src/core/utils/auth-token-interceptor.ts:94](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/admin/src/core/utils/auth-token-interceptor.ts#L94) | A condition decides whether rxjs#throwError runs |
| 50 | `TYPEORM-007` | [api/src/app/modules/project/project-auth.service.ts:88](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/project/project-auth.service.ts#L88) | Cannot verify typeorm#Repository where |
| 51 | `TYPEORM-011` | [api/src/e2e/batch.e2e.spec.ts:271](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/e2e/batch.e2e.spec.ts#L271) | Unresolved argument of typeorm#DataSource |
| 52 | `TYPEORM-011` | [api/src/e2e/batch.e2e.spec.ts:279](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/e2e/batch.e2e.spec.ts#L279) | Unresolved argument of typeorm#DataSource |
| 53 | `TYPEORM-011` | [api/src/e2e/batch.e2e.spec.ts:280](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/e2e/batch.e2e.spec.ts#L280) | Unresolved argument of typeorm#DataSource |
| 54 | `TYPEORM-011` | [api/src/e2e/batch.e2e.spec.ts:283](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/e2e/batch.e2e.spec.ts#L283) | Unresolved argument of typeorm#DataSource |
| 55 | `TYPEORM-011` | [api/src/e2e/batch.e2e.spec.ts:287](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/e2e/batch.e2e.spec.ts#L287) | Unresolved argument of typeorm#DataSource |
| 56 | `TYPEORM-011` | [api/src/e2e/batch.e2e.spec.ts:307](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/e2e/batch.e2e.spec.ts#L307) | Unresolved argument of typeorm#DataSource |
| 57 | `TYPEORM-012` | [api/src/app/modules/spatial-feature/spatial-feature.service.ts:112](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/spatial-feature/spatial-feature.service.ts#L112) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 58 | `TYPEORM-012` | [api/src/app/modules/spatial-feature/spatial-feature.service.ts:113](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/spatial-feature/spatial-feature.service.ts#L113) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 59 | `TYPEORM-012` | [api/src/app/modules/spatial-feature/spatial-feature.service.ts:117](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/spatial-feature/spatial-feature.service.ts#L117) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 60 | `TYPEORM-012` | [api/src/app/modules/spatial-feature/spatial-feature.service.ts:134](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/app/modules/spatial-feature/spatial-feature.service.ts#L134) | Unresolved argument of typeorm#DataSource.createQueryRunner |
| 61 | `TYPEORM-013` | [api/src/e2e/batch.e2e.spec.ts:172](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/e2e/batch.e2e.spec.ts#L172) | Unresolved argument of typeorm#DataSource |
| 62 | `TYPEORM-013` | [api/src/main.ts:19](https://github.com/bcgov/nr-fom/blob/65e018d27aae7123c80bfcf7026bda7e5b48399e/api/src/main.ts#L19) | Unresolved argument of typeorm#DataSource |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.8.2 | 9 | 38 | 3 | 0 |
| `@nestjs/typeorm` | 12.0.3 | 0 | 44 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 6 | 25 | 2 |
| `@nestjs/core` | 12.7.0 | 0 | 12 | 7 | 0 |
| `nodemailer` | 10.6.7 | 0 | 7 | 6 | 4 |
| `@nestjs/testing` | 12.7.0 | 0 | 16 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 15 | 0 | 0 |
| `typeorm` | 1.1.4 | 0 | 1 | 13 | 0 |
| `@aws-sdk/client-s3` | 3.1190.0 | 0 | 6 | 6 | 1 |
| `@nestjs/config` | 12.1.1 | 0 | 4 | 1 | 0 |
| `supertest` | 7.3.2 | 0 | 5 | 0 | 0 |
| `@nestjs/axios` | 12.0.2 | 0 | 1 | 1 | 0 |
| `@nestjs/swagger` | 12.1.3 | 0 | 1 | 0 | 1 |
| `@nestjs/cli` | 12.0.15 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `@nestjs/schedule` | 12.0.4 | 0 | 0 | 0 | 0 |
| **Total** | | **9** | **158** | **62** | **8** |

<details>
<summary>Results by rule (86 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 4 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 0 | 3 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 3 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 3 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 3 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 3 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 3 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 3 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 3 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-002`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.module.ts#L50-L55) | 0 | 1 | 0 | 0 |
| [`NEST-AXIOS-003`](https://github.com/nestjs/axios/blob/4ec94683bd10f07587488e8cf61ba18891934a7d/lib/http.service.ts#L22-L27) | 0 | 0 | 1 | 0 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-003`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/register-as.util.ts#L28-L45) | 0 | 2 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 1 | 0 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 9 | 0 | 0 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 3 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-003`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/package.json#L38-L40) | 0 | 1 | 0 | 0 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-001`](https://docs.nestjs.com/pipes) | 0 | 0 | 1 | 0 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 1 | 0 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 1 | 0 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 16 | 0 | 0 |
| [`NEST-TYPEORM-001`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 10 | 0 | 0 |
| [`NEST-TYPEORM-002`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/common/typeorm.utils.ts#L44-L50) | 0 | 16 | 0 | 0 |
| [`NEST-TYPEORM-003`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm.module.ts#L35-L46) | 0 | 16 | 0 | 0 |
| [`NEST-TYPEORM-004`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/package.json#L30-L32) | 0 | 1 | 0 | 0 |
| [`NEST-TYPEORM-005`](https://github.com/nestjs/typeorm/blob/2e3a2d932d27ad1ff76e5fa914b09bb2f89c45b3/lib/typeorm-core.module.ts#L170-L206) | 0 | 1 | 0 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 2 | 1 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 1 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 1 | 0 | 0 |
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 8 | 0 | 0 |
| [`RXJS-007`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/lastValueFrom.ts#L54-L76) | 0 | 8 | 2 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 21 | 1 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 9 | 0 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-006`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L71-L88) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 1 | 0 | 0 |
| [`TYPEORM-007`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/entity-manager/EntityManager.ts#L1317-L1321) | 0 | 0 | 1 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 6 | 0 |
| [`TYPEORM-012`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/query-runner/QueryRunner.ts#L131) | 0 | 0 | 4 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@nestjs/schedule` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 68 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular-devkit/architect`, `@angular-devkit/core`, `@angular-eslint/builder`, `@angular-eslint/eslint-plugin`, `@angular-eslint/eslint-plugin-template`, `@angular-eslint/schematics`, `@angular-eslint/template-parser`, `@angular/build`, `@angular/cdk`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/localize`, `@angular/material`, `@angular/platform-browser`, `@angular/router`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@ng-bootstrap/ng-bootstrap`, `@ngx-dropzone/cdk`, `@ngx-dropzone/material`, `@openapitools/openapi-generator-cli`, `@playwright/test`, `@popperjs/core`, `@types/file-saver-es`, `@types/geojson`, `@types/jest`, `@types/jsonwebtoken`, `@types/leaflet`, `@types/leaflet.markercluster`, `@types/lodash`, `@types/luxon`, `@types/multer`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `angular-auth-oidc-client`, `apexcharts`, `bootstrap`, `class-transformer`, `class-validator`, `dayjs`, `eslint`, `eslint-config-prettier`, `file-saver-es`, `jest`, `jest-environment-jsdom`, `jest-preset-angular`, `jest-sonar-reporter`, `joi`, `json-2-csv`, `jwks-rsa`, `leaflet`, `leaflet.markercluster`, `lodash`, `luxon`, `nestjs-pino`, `ng-apexcharts`, `node-cache`, `remeda`, `ts-jest`, `ts-node`, `tslib`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bcgov/nr-fom.git
cd nr-fom
git checkout 65e018d27aae7123c80bfcf7026bda7e5b48399e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
