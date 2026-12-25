# 1ih29c2002-max/ruknyio

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [1ih29c2002-max/ruknyio](https://github.com/1ih29c2002-max/ruknyio) |
| Commit | [`aaabe82`](https://github.com/1ih29c2002-max/ruknyio/tree/aaabe8288e704c42796926d59a477ed69ef8d8c6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 466 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,248 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 519 | The code follows the rule |
| Open | 239 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,488 | The rule does not concern this place or the installed version |
| **Total** | **3,248** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [1ih29c2002-max__ruknyio.csv.gz](1ih29c2002-max__ruknyio.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `RXJS-011`, 2 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script: 1, Confirmed by reading the code: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 2 places</summary>

- [apps/api/src/core/common/interceptors/bigint.interceptor.ts:8](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/core/common/interceptors/bigint.interceptor.ts#L8)
- [apps/api/src/core/common/interceptors/performance.interceptor.ts:11](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/core/common/interceptors/performance.interceptor.ts#L11)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 82 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 74 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 48 | It depends on a condition that the source does not settle. |
| A configuration value cannot be read | 24 | For example, a function builds the configuration. |
| An export or result cannot be read | 5 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **239** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([apps/web/next.config.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/next.config.ts#L1))
- Unverified application startup ([apps/api/src/main-secure.ts:25](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/main-secure.ts#L25))
- Incomplete registration scope for AppModule ([apps/api/src/app.module.ts:63](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/app.module.ts#L63))

<details>
<summary>All 239 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/api/src/services/s3.service.ts:71](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L71) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [apps/api/src/services/s3.service.ts:101](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L101) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 3 | `AWS-S3-004` | [apps/api/src/services/s3.service.ts:113](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L113) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 4 | `AWS-S3-004` | [apps/api/src/services/s3.service.ts:128](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L128) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 5 | `AWS-S3-004` | [apps/api/src/services/s3.service.ts:147](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L147) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [apps/api/src/shared/services/s3.service.ts:262](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L262) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 7 | `AWS-S3-004` | [apps/api/src/shared/services/s3.service.ts:293](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L293) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 8 | `AWS-S3-004` | [apps/api/src/shared/services/s3.service.ts:347](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L347) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 9 | `AWS-S3-004` | [apps/api/src/shared/services/s3.service.ts:366](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L366) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 10 | `AWS-S3-004` | [apps/api/src/shared/services/s3.service.ts:423](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L423) | Cannot verify @aws-sdk/client-s3#HeadBucketCommand Bucket |
| 11 | `AWS-S3-005` | [apps/api/src/services/s3.service.ts:71](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L71) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 12 | `AWS-S3-005` | [apps/api/src/services/s3.service.ts:113](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L113) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 13 | `AWS-S3-005` | [apps/api/src/services/s3.service.ts:128](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L128) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 14 | `AWS-S3-005` | [apps/api/src/services/s3.service.ts:147](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L147) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 15 | `AWS-S3-005` | [apps/api/src/shared/services/s3.service.ts:262](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L262) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 16 | `AWS-S3-005` | [apps/api/src/shared/services/s3.service.ts:293](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L293) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 17 | `AWS-S3-005` | [apps/api/src/shared/services/s3.service.ts:347](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L347) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 18 | `AWS-S3-005` | [apps/api/src/shared/services/s3.service.ts:366](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L366) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 19 | `AWS-S3-007` | [apps/api/src/services/s3.service.ts:34](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L34) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 20 | `AWS-S3-007` | [apps/api/src/shared/services/s3.service.ts:120](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L120) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 21 | `AWS-S3-008` | [apps/api/src/services/s3.service.ts:34](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/services/s3.service.ts#L34) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 22 | `AWS-S3-008` | [apps/api/src/shared/services/s3.service.ts:120](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/shared/services/s3.service.ts#L120) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 23 | `NEST-THROTTLE-005` | [apps/api/src/domain/auth/auth.controller.ts:93](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/auth/auth.controller.ts#L93) | Unresolved argument of @nestjs/throttler#Throttle |
| 24 | `NEST-THROTTLE-005` | [apps/api/src/domain/auth/quicksign.controller.ts:80](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/auth/quicksign.controller.ts#L80) | Unresolved argument of @nestjs/throttler#Throttle |
| 25 | `NEST-THROTTLE-005` | [apps/api/src/domain/auth/quicksign.controller.ts:421](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/auth/quicksign.controller.ts#L421) | Unresolved argument of @nestjs/throttler#Throttle |
| 26 | `NEST-THROTTLE-006` | [apps/api/src/domain/auth/auth.controller.ts:93](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/auth/auth.controller.ts#L93) | Cannot verify @nestjs/throttler#Throttle default |
| 27 | `NEST-THROTTLE-006` | [apps/api/src/domain/auth/quicksign.controller.ts:80](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/auth/quicksign.controller.ts#L80) | Cannot verify @nestjs/throttler#Throttle default |
| 28 | `NEST-THROTTLE-006` | [apps/api/src/domain/auth/quicksign.controller.ts:421](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/auth/quicksign.controller.ts#L421) | Cannot verify @nestjs/throttler#Throttle default |
| 29 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/AnalyticsIntegrations.tsx:5](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/AnalyticsIntegrations.tsx#L5) | Conditional module reachability |
| 30 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/IPBlocklist.tsx:18](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/IPBlocklist.tsx#L18) | Conditional module reachability |
| 31 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/IPProtectionSettings.tsx:36](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/IPProtectionSettings.tsx#L36) | Conditional module reachability |
| 32 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/IPProtectionSettings.tsx:398](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/IPProtectionSettings.tsx#L398) | Conditional module reachability |
| 33 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/IntegrationsOverview.tsx:5](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/IntegrationsOverview.tsx#L5) | Conditional module reachability |
| 34 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/NotificationIntegrations.tsx:5](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/NotificationIntegrations.tsx#L5) | Conditional module reachability |
| 35 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/SecurityLogs.tsx:48](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/SecurityLogs.tsx#L48) | Conditional module reachability |
| 36 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/SessionsManager.tsx:23](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/SessionsManager.tsx#L23) | Conditional module reachability |
| 37 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/SocialIntegrations.tsx:5](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/SocialIntegrations.tsx#L5) | Conditional module reachability |
| 38 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/StorageIntegrations.tsx:22](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/StorageIntegrations.tsx#L22) | Conditional module reachability |
| 39 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/TrustedDevices.tsx:20](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/TrustedDevices.tsx#L20) | Conditional module reachability |
| 40 | `NEXT-ACTION-001` | [apps/web/src/components/(app)/settings/TwoFactorAuth.tsx:129](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/TwoFactorAuth.tsx#L129) | Conditional module reachability |
| 41 | `NEXT-ACTION-001` | [apps/web/src/components/landing/features-enhanced.tsx:33](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/features-enhanced.tsx#L33) | Conditional module reachability |
| 42 | `NEXT-ACTION-001` | [apps/web/src/components/landing/footer.tsx:30](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/footer.tsx#L30) | Conditional module reachability |
| 43 | `NEXT-ACTION-001` | [apps/web/src/components/landing/testimonials.tsx:137](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/testimonials.tsx#L137) | Conditional module reachability |
| 44 | `NEXT-ACTION-001` | [apps/web/src/components/landing/why-enhanced.tsx:43](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/why-enhanced.tsx#L43) | Conditional module reachability |
| 45 | `NEXT-ACTION-001` | [apps/web/src/components/ui/badge.tsx:46](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/ui/badge.tsx#L46) | Conditional module reachability |
| 46 | `NEXT-ACTION-001` | [apps/web/src/components/ui/badge.tsx:46](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/ui/badge.tsx#L46) | Conditional module reachability |
| 47 | `NEXT-ACTION-001` | [apps/web/src/lib/hooks/settings/useSecuritySettings.ts:59](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useSecuritySettings.ts#L59) | Conditional module reachability |
| 48 | `NEXT-ACTION-001` | [apps/web/src/lib/hooks/settings/useStorage.ts:51](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useStorage.ts#L51) | Conditional module reachability |
| 49 | `NEXT-ACTION-001` | [apps/web/src/lib/hooks/settings/useStorage.ts:63](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useStorage.ts#L63) | Conditional module reachability |
| 50 | `NEXT-ACTION-001` | [apps/web/src/lib/hooks/settings/useStorage.ts:75](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useStorage.ts#L75) | Conditional module reachability |
| 51 | `NEXT-ACTION-001` | [apps/web/src/lib/hooks/settings/useStorage.ts:98](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useStorage.ts#L98) | Conditional module reachability |
| 52 | `NEXT-ACTION-001` | [apps/web/src/lib/hooks/settings/useStorage.ts:351](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useStorage.ts#L351) | Conditional module reachability |
| 53 | `NEXT-APP-001` | [apps/web/src/app/(auth)/auth/callback/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/callback/page.tsx#L1) | - |
| 54 | `NEXT-APP-001` | [apps/web/src/app/(auth)/auth/verify-2fa/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify-2fa/page.tsx#L1) | - |
| 55 | `NEXT-APP-001` | [apps/web/src/app/(auth)/auth/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify/page.tsx#L1) | - |
| 56 | `NEXT-APP-001` | [apps/web/src/app/(auth)/check-email/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/check-email/page.tsx#L1) | - |
| 57 | `NEXT-APP-001` | [apps/web/src/app/(auth)/complete-profile/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/complete-profile/page.tsx#L1) | - |
| 58 | `NEXT-APP-001` | [apps/web/src/app/(auth)/login/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/login/page.tsx#L1) | - |
| 59 | `NEXT-APP-001` | [apps/web/src/app/(auth)/quicksign/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/quicksign/verify/page.tsx#L1) | - |
| 60 | `NEXT-APP-001` | [apps/web/src/app/(auth)/welcome/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/welcome/page.tsx#L1) | - |
| 61 | `NEXT-APP-001` | [apps/web/src/app/(user)/app/notifications/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/notifications/page.tsx#L1) | - |
| 62 | `NEXT-APP-001` | [apps/web/src/app/(user)/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/page.tsx#L1) | - |
| 63 | `NEXT-APP-001` | [apps/web/src/app/(user)/app/settings/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/page.tsx#L1) | - |
| 64 | `NEXT-APP-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L1) | - |
| 65 | `NEXT-APP-001` | [apps/web/src/app/offline/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/offline/page.tsx#L1) | - |
| 66 | `NEXT-APP-001` | [apps/web/src/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/page.tsx#L1) | - |
| 67 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/AnalyticsIntegrations.tsx:5](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/AnalyticsIntegrations.tsx#L5) | Conditional module reachability |
| 68 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/IPBlocklist.tsx:18](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/IPBlocklist.tsx#L18) | Conditional module reachability |
| 69 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/IPProtectionSettings.tsx:36](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/IPProtectionSettings.tsx#L36) | Conditional module reachability |
| 70 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/IPProtectionSettings.tsx:398](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/IPProtectionSettings.tsx#L398) | Conditional module reachability |
| 71 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/IntegrationsOverview.tsx:5](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/IntegrationsOverview.tsx#L5) | Conditional module reachability |
| 72 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/NotificationIntegrations.tsx:5](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/NotificationIntegrations.tsx#L5) | Conditional module reachability |
| 73 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/SecurityLogs.tsx:48](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/SecurityLogs.tsx#L48) | Conditional module reachability |
| 74 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/SessionsManager.tsx:23](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/SessionsManager.tsx#L23) | Conditional module reachability |
| 75 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/SocialIntegrations.tsx:5](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/SocialIntegrations.tsx#L5) | Conditional module reachability |
| 76 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/StorageIntegrations.tsx:22](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/StorageIntegrations.tsx#L22) | Conditional module reachability |
| 77 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/TrustedDevices.tsx:20](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/TrustedDevices.tsx#L20) | Conditional module reachability |
| 78 | `NEXT-CACHE-001` | [apps/web/src/components/(app)/settings/TwoFactorAuth.tsx:129](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/settings/TwoFactorAuth.tsx#L129) | Conditional module reachability |
| 79 | `NEXT-CACHE-001` | [apps/web/src/components/landing/features-enhanced.tsx:33](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/features-enhanced.tsx#L33) | Conditional module reachability |
| 80 | `NEXT-CACHE-001` | [apps/web/src/components/landing/footer.tsx:30](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/footer.tsx#L30) | Conditional module reachability |
| 81 | `NEXT-CACHE-001` | [apps/web/src/components/landing/testimonials.tsx:137](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/testimonials.tsx#L137) | Conditional module reachability |
| 82 | `NEXT-CACHE-001` | [apps/web/src/components/landing/why-enhanced.tsx:43](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/why-enhanced.tsx#L43) | Conditional module reachability |
| 83 | `NEXT-CACHE-001` | [apps/web/src/components/ui/badge.tsx:46](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/ui/badge.tsx#L46) | Conditional module reachability |
| 84 | `NEXT-CACHE-001` | [apps/web/src/components/ui/badge.tsx:46](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/ui/badge.tsx#L46) | Conditional module reachability |
| 85 | `NEXT-CACHE-001` | [apps/web/src/lib/hooks/settings/useSecuritySettings.ts:59](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useSecuritySettings.ts#L59) | Conditional module reachability |
| 86 | `NEXT-CACHE-001` | [apps/web/src/lib/hooks/settings/useStorage.ts:51](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useStorage.ts#L51) | Conditional module reachability |
| 87 | `NEXT-CACHE-001` | [apps/web/src/lib/hooks/settings/useStorage.ts:63](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useStorage.ts#L63) | Conditional module reachability |
| 88 | `NEXT-CACHE-001` | [apps/web/src/lib/hooks/settings/useStorage.ts:75](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useStorage.ts#L75) | Conditional module reachability |
| 89 | `NEXT-CACHE-001` | [apps/web/src/lib/hooks/settings/useStorage.ts:98](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useStorage.ts#L98) | Conditional module reachability |
| 90 | `NEXT-CACHE-001` | [apps/web/src/lib/hooks/settings/useStorage.ts:351](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/settings/useStorage.ts#L351) | Conditional module reachability |
| 91 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/auth/callback/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/callback/page.tsx#L1) | - |
| 92 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/auth/callback/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/callback/page.tsx#L1) | - |
| 93 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/auth/verify-2fa/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify-2fa/page.tsx#L1) | - |
| 94 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/auth/verify-2fa/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify-2fa/page.tsx#L1) | - |
| 95 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/auth/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify/page.tsx#L1) | - |
| 96 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/auth/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify/page.tsx#L1) | - |
| 97 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/check-email/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/check-email/page.tsx#L1) | - |
| 98 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/check-email/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/check-email/page.tsx#L1) | - |
| 99 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/complete-profile/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/complete-profile/page.tsx#L1) | - |
| 100 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/complete-profile/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/complete-profile/page.tsx#L1) | - |
| 101 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/login/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/login/page.tsx#L1) | - |
| 102 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/login/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/login/page.tsx#L1) | - |
| 103 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/quicksign/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/quicksign/verify/page.tsx#L1) | - |
| 104 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/quicksign/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/quicksign/verify/page.tsx#L1) | - |
| 105 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/welcome/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/welcome/page.tsx#L1) | - |
| 106 | `NEXT-CLIENT-001` | [apps/web/src/app/(auth)/welcome/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/welcome/page.tsx#L1) | - |
| 107 | `NEXT-CLIENT-001` | [apps/web/src/app/(user)/app/notifications/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/notifications/page.tsx#L1) | - |
| 108 | `NEXT-CLIENT-001` | [apps/web/src/app/(user)/app/notifications/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/notifications/page.tsx#L1) | - |
| 109 | `NEXT-CLIENT-001` | [apps/web/src/app/(user)/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/page.tsx#L1) | - |
| 110 | `NEXT-CLIENT-001` | [apps/web/src/app/(user)/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/page.tsx#L1) | - |
| 111 | `NEXT-CLIENT-001` | [apps/web/src/app/(user)/app/settings/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/layout.tsx#L1) | - |
| 112 | `NEXT-CLIENT-001` | [apps/web/src/app/(user)/app/settings/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/layout.tsx#L1) | - |
| 113 | `NEXT-CLIENT-001` | [apps/web/src/app/(user)/app/settings/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/page.tsx#L1) | - |
| 114 | `NEXT-CLIENT-001` | [apps/web/src/app/(user)/app/settings/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/page.tsx#L1) | - |
| 115 | `NEXT-CLIENT-001` | [apps/web/src/app/(user)/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/layout.tsx#L1) | - |
| 116 | `NEXT-CLIENT-001` | [apps/web/src/app/(user)/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/layout.tsx#L1) | - |
| 117 | `NEXT-CLIENT-001` | [apps/web/src/app/offline/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/offline/page.tsx#L1) | - |
| 118 | `NEXT-CLIENT-001` | [apps/web/src/app/offline/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/offline/page.tsx#L1) | - |
| 119 | `NEXT-CONFIG-001` | [apps/web/next.config.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 120 | `NEXT-CONFIG-002` | [apps/web/next.config.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/next.config.ts#L1) | Unresolved configuration field distDir |
| 121 | `NEXT-CONFIG-003` | [apps/web/next.config.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/next.config.ts#L1) | Unresolved configuration field basePath |
| 122 | `NEXT-EXPORT-001` | [apps/web/next.config.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/next.config.ts#L1) | Unresolved configuration combination |
| 123 | `NEXT-FETCH-001` | [apps/web/src/app/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/layout.tsx#L1) | - |
| 124 | `NEXT-FETCH-001` | [apps/web/src/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/page.tsx#L1) | - |
| 125 | `NEXT-GROUP-001` | [apps/web/src/app/(auth)/auth/callback/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/callback/page.tsx#L1) | - |
| 126 | `NEXT-GROUP-001` | [apps/web/src/app/(auth)/auth/verify-2fa/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify-2fa/page.tsx#L1) | - |
| 127 | `NEXT-GROUP-001` | [apps/web/src/app/(auth)/auth/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify/page.tsx#L1) | - |
| 128 | `NEXT-GROUP-001` | [apps/web/src/app/(auth)/check-email/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/check-email/page.tsx#L1) | - |
| 129 | `NEXT-GROUP-001` | [apps/web/src/app/(auth)/complete-profile/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/complete-profile/page.tsx#L1) | - |
| 130 | `NEXT-GROUP-001` | [apps/web/src/app/(auth)/login/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/login/page.tsx#L1) | - |
| 131 | `NEXT-GROUP-001` | [apps/web/src/app/(auth)/quicksign/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/quicksign/verify/page.tsx#L1) | - |
| 132 | `NEXT-GROUP-001` | [apps/web/src/app/(auth)/welcome/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/welcome/page.tsx#L1) | - |
| 133 | `NEXT-GROUP-001` | [apps/web/src/app/(user)/app/notifications/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/notifications/page.tsx#L1) | - |
| 134 | `NEXT-GROUP-001` | [apps/web/src/app/(user)/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/page.tsx#L1) | - |
| 135 | `NEXT-GROUP-001` | [apps/web/src/app/(user)/app/settings/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/page.tsx#L1) | - |
| 136 | `NEXT-GROUP-001` | [apps/web/src/app/offline/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/offline/page.tsx#L1) | - |
| 137 | `NEXT-GROUP-001` | [apps/web/src/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/page.tsx#L1) | - |
| 138 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:120](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L120) | Unresolved result for GET |
| 139 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:124](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L124) | Unresolved result for POST |
| 140 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:128](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L128) | Unresolved result for PUT |
| 141 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:132](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L132) | Unresolved result for PATCH |
| 142 | `NEXT-HANDLER-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:136](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L136) | Unresolved result for DELETE |
| 143 | `NEXT-IMAGE-001` | [apps/web/src/components/(app)/dashboard/notifications-sidebar.tsx:218](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/dashboard/notifications-sidebar.tsx#L218) | Cannot verify next/image#default width, height |
| 144 | `NEXT-IMAGE-001` | [apps/web/src/components/ui/animated-tooltip.tsx:107](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/ui/animated-tooltip.tsx#L107) | Cannot verify next/image#default width, height |
| 145 | `NEXT-IMAGE-001` | [apps/web/src/components/ui/optimized-image.tsx:83](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/ui/optimized-image.tsx#L83) | Cannot verify next/image#default width, height |
| 146 | `NEXT-IMAGE-001` | [apps/web/src/components/ui/optimized-image.tsx:156](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/ui/optimized-image.tsx#L156) | Cannot verify next/image#default width, height |
| 147 | `NEXT-ISR-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:119](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L119) | Unresolved invocation target |
| 148 | `NEXT-ISR-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:123](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L123) | Unresolved invocation target |
| 149 | `NEXT-ISR-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:127](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L127) | Unresolved invocation target |
| 150 | `NEXT-ISR-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:131](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L131) | Unresolved invocation target |
| 151 | `NEXT-ISR-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:135](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L135) | Unresolved invocation target |
| 152 | `NEXT-LAYOUT-001` | [apps/web/src/app/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/layout.tsx#L1) | - |
| 153 | `NEXT-LINK-001` | [apps/web/src/app/(user)/app/settings/layout.tsx:273](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/layout.tsx#L273) | Cannot verify next/link#default href, as |
| 154 | `NEXT-LINK-001` | [apps/web/src/components/(app)/dashboard/dashboard-header.tsx:131](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/dashboard/dashboard-header.tsx#L131) | Cannot verify next/link#default href, as |
| 155 | `NEXT-LINK-001` | [apps/web/src/components/(app)/dashboard/recent-activities.tsx:333](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/dashboard/recent-activities.tsx#L333) | Cannot verify next/link#default href, as |
| 156 | `NEXT-LINK-001` | [apps/web/src/components/(app)/sheard/sidebar.tsx:369](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/%28app%29/sheard/sidebar.tsx#L369) | Cannot verify next/link#default href, as |
| 157 | `NEXT-LINK-001` | [apps/web/src/components/landing/footer.tsx:49](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/footer.tsx#L49) | Cannot verify next/link#default href, as |
| 158 | `NEXT-LINK-001` | [apps/web/src/components/landing/footer.tsx:63](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/footer.tsx#L63) | Cannot verify next/link#default href, as |
| 159 | `NEXT-LINK-001` | [apps/web/src/components/landing/footer.tsx:77](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/footer.tsx#L77) | Cannot verify next/link#default href, as |
| 160 | `NEXT-LINK-001` | [apps/web/src/components/landing/footer.tsx:94](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/footer.tsx#L94) | Cannot verify next/link#default href, as |
| 161 | `NEXT-LINK-001` | [apps/web/src/components/landing/header.tsx:125](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/header.tsx#L125) | Cannot verify next/link#default href, as |
| 162 | `NEXT-LINK-001` | [apps/web/src/components/landing/header.tsx:250](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/landing/header.tsx#L250) | Cannot verify next/link#default href, as |
| 163 | `NEXT-LINK-001` | [apps/web/src/components/smart-link.tsx:83](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/smart-link.tsx#L83) | Cannot verify next/link#default href, as |
| 164 | `NEXT-LINK-001` | [apps/web/src/components/ui/bento-grid.tsx:79](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/ui/bento-grid.tsx#L79) | Cannot verify next/link#default href, as |
| 165 | `NEXT-LOCALE-001` | [apps/web/next.config.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/next.config.ts#L1) | Unresolved configuration combination |
| 166 | `NEXT-META-001` | [apps/web/src/app/(auth)/auth/callback/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/callback/page.tsx#L1) | - |
| 167 | `NEXT-META-001` | [apps/web/src/app/(auth)/auth/verify-2fa/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify-2fa/page.tsx#L1) | - |
| 168 | `NEXT-META-001` | [apps/web/src/app/(auth)/auth/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify/page.tsx#L1) | - |
| 169 | `NEXT-META-001` | [apps/web/src/app/(auth)/check-email/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/check-email/page.tsx#L1) | - |
| 170 | `NEXT-META-001` | [apps/web/src/app/(auth)/complete-profile/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/complete-profile/page.tsx#L1) | - |
| 171 | `NEXT-META-001` | [apps/web/src/app/(auth)/login/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/login/page.tsx#L1) | - |
| 172 | `NEXT-META-001` | [apps/web/src/app/(auth)/quicksign/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/quicksign/verify/page.tsx#L1) | - |
| 173 | `NEXT-META-001` | [apps/web/src/app/(auth)/welcome/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/welcome/page.tsx#L1) | - |
| 174 | `NEXT-META-001` | [apps/web/src/app/(user)/app/notifications/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/notifications/page.tsx#L1) | - |
| 175 | `NEXT-META-001` | [apps/web/src/app/(user)/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/page.tsx#L1) | - |
| 176 | `NEXT-META-001` | [apps/web/src/app/(user)/app/settings/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/layout.tsx#L1) | - |
| 177 | `NEXT-META-001` | [apps/web/src/app/(user)/app/settings/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/page.tsx#L1) | - |
| 178 | `NEXT-META-001` | [apps/web/src/app/(user)/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/layout.tsx#L1) | - |
| 179 | `NEXT-META-001` | [apps/web/src/app/layout.tsx:23](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/layout.tsx#L23) | - |
| 180 | `NEXT-META-001` | [apps/web/src/app/offline/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/offline/page.tsx#L1) | - |
| 181 | `NEXT-META-001` | [apps/web/src/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/page.tsx#L1) | - |
| 182 | `NEXT-PROXY-001` | [apps/web/src/proxy.ts:14](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/proxy.ts#L14) | - |
| 183 | `NEXT-PROXY-002` | [apps/web/src/proxy.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/proxy.ts#L1) | - |
| 184 | `NEXT-RSC-001` | [apps/web/src/app/api/auth/\[...path\]/route.ts:11](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L11) | - |
| 185 | `NEXT-RSC-001` | [apps/web/src/app/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/layout.tsx#L1) | - |
| 186 | `NEXT-RSC-001` | [apps/web/src/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/page.tsx#L1) | - |
| 187 | `NEXT-RSC-001` | [apps/web/src/lib/config/index.ts:11](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/config/index.ts#L11) | - |
| 188 | `NEXT-RSC-001` | [apps/web/src/providers/index.ts:5](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/providers/index.ts#L5) | - |
| 189 | `NEXT-RSC-001` | [apps/web/src/proxy.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/proxy.ts#L1) | - |
| 190 | `NEXT-RUNTIME-002` | [apps/web/src/app/(auth)/auth/callback/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/callback/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 191 | `NEXT-RUNTIME-002` | [apps/web/src/app/(auth)/auth/verify-2fa/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify-2fa/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 192 | `NEXT-RUNTIME-002` | [apps/web/src/app/(auth)/auth/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/auth/verify/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 193 | `NEXT-RUNTIME-002` | [apps/web/src/app/(auth)/check-email/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/check-email/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 194 | `NEXT-RUNTIME-002` | [apps/web/src/app/(auth)/complete-profile/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/complete-profile/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 195 | `NEXT-RUNTIME-002` | [apps/web/src/app/(auth)/login/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/login/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 196 | `NEXT-RUNTIME-002` | [apps/web/src/app/(auth)/quicksign/verify/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/quicksign/verify/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 197 | `NEXT-RUNTIME-002` | [apps/web/src/app/(auth)/welcome/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28auth%29/welcome/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 198 | `NEXT-RUNTIME-002` | [apps/web/src/app/(user)/app/notifications/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/notifications/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 199 | `NEXT-RUNTIME-002` | [apps/web/src/app/(user)/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 200 | `NEXT-RUNTIME-002` | [apps/web/src/app/(user)/app/settings/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 201 | `NEXT-RUNTIME-002` | [apps/web/src/app/(user)/app/settings/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/app/settings/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 202 | `NEXT-RUNTIME-002` | [apps/web/src/app/(user)/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/%28user%29/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 203 | `NEXT-RUNTIME-002` | [apps/web/src/app/api/auth/\[...path\]/route.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/api/auth/%5B...path%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 204 | `NEXT-RUNTIME-002` | [apps/web/src/app/layout.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 205 | `NEXT-RUNTIME-002` | [apps/web/src/app/offline/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/offline/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 206 | `NEXT-RUNTIME-002` | [apps/web/src/app/page.tsx:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 207 | `NEXT-TARGET-001` | [apps/web/next.config.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/next.config.ts#L1) | Unresolved configuration field target |
| 208 | `NEXT-WORKSPACE-001` | [apps/web/next.config.ts:1](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 209 | `REACT-002` | [apps/web/src/components/ui/animated-select.tsx:76](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/components/ui/animated-select.tsx#L76) | A condition decides whether react#cloneElement runs |
| 210 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:135](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L135) | Unresolved argument of socket.io#Server |
| 211 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:153](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L153) | Unresolved argument of socket.io#Server |
| 212 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:173](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L173) | Unresolved argument of socket.io#Server |
| 213 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:192](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L192) | Unresolved argument of socket.io#Server |
| 214 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:212](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L212) | Unresolved argument of socket.io#Server |
| 215 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:232](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L232) | Unresolved argument of socket.io#Server |
| 216 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:252](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L252) | Unresolved argument of socket.io#Server |
| 217 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:272](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L272) | Unresolved argument of socket.io#Server |
| 218 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:292](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L292) | Unresolved argument of socket.io#Server |
| 219 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:313](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L313) | Unresolved argument of socket.io#Server |
| 220 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:328](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L328) | Unresolved argument of socket.io#Server |
| 221 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:348](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L348) | Unresolved argument of socket.io#Server |
| 222 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:351](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L351) | Unresolved argument of socket.io#Server |
| 223 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:370](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L370) | Unresolved argument of socket.io#Server |
| 224 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:386](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L386) | Unresolved argument of socket.io#Server |
| 225 | `SOCKETIO-001` | [apps/api/src/domain/events/events.gateway.ts:405](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/events/events.gateway.ts#L405) | Unresolved argument of socket.io#Server |
| 226 | `SOCKETIO-001` | [apps/api/src/domain/notifications/notifications.gateway.ts:126](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/notifications/notifications.gateway.ts#L126) | Unresolved argument of socket.io#Server |
| 227 | `SOCKETIO-001` | [apps/api/src/domain/notifications/notifications.gateway.ts:134](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/notifications/notifications.gateway.ts#L134) | Unresolved argument of socket.io#Server |
| 228 | `SOCKETIO-001` | [apps/api/src/domain/notifications/notifications.gateway.ts:160](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/domain/notifications/notifications.gateway.ts#L160) | Unresolved argument of socket.io#Server |
| 229 | `SOCKETIO-001` | [apps/api/src/infrastructure/security/security.gateway.ts:74](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/infrastructure/security/security.gateway.ts#L74) | Unresolved argument of socket.io#Server |
| 230 | `SOCKETIO-001` | [apps/api/src/infrastructure/security/security.gateway.ts:80](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/api/src/infrastructure/security/security.gateway.ts#L80) | Unresolved argument of socket.io#Server |
| 231 | `TQ-QUERY-002` | [apps/web/src/providers/query-provider.tsx:92](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/providers/query-provider.tsx#L92) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 232 | `TQ-QUERY-006` | [apps/web/src/lib/hooks/use-api.ts:27](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/use-api.ts#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 233 | `TQ-QUERY-012` | [apps/web/src/lib/hooks/use-api.ts:27](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/use-api.ts#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 234 | `TQ-QUERY-014` | [apps/web/src/lib/hooks/use-api.ts:27](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/use-api.ts#L27) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 235 | `TQ-QUERY-015` | [apps/web/src/lib/hooks/use-api.ts:27](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/use-api.ts#L27) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 236 | `TQ-QUERY-015` | [apps/web/src/lib/hooks/use-api.ts:50](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/use-api.ts#L50) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 237 | `TQ-QUERY-016` | [apps/web/src/lib/hooks/use-api.ts:27](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/use-api.ts#L27) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 238 | `TQ-QUERY-017` | [apps/web/src/lib/hooks/use-api.ts:27](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/use-api.ts#L27) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 239 | `TQ-QUERY-019` | [apps/web/src/lib/hooks/use-api.ts:27](https://github.com/1ih29c2002-max/ruknyio/blob/aaabe8288e704c42796926d59a477ed69ef8d8c6/apps/web/src/lib/hooks/use-api.ts#L27) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/core` | 11.1.7 | 0 | 0 | 0 | 1,374 |
| `next` | 16.1.4 | 0 | 32 | 180 | 958 |
| `react` | 19.2.3 | 0 | 244 | 1 | 0 |
| `zod` | 4.3.5 | 0 | 176 | 0 | 0 |
| `@nestjs/throttler` | 6.4.0 | 0 | 56 | 6 | 0 |
| `ioredis` | 5.9.0 | 0 | 0 | 0 | 33 |
| `@aws-sdk/client-s3` | 3.958.0 | 0 | 0 | 22 | 9 |
| `@prisma/client` | 6.19.0, 6.19.1, 7.3.0 | 0 | 0 | 0 | 28 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 28 |
| `socket.io` | 4.8.1 | 0 | 0 | 21 | 0 |
| `@nestjs/jwt` | 11.0.1 | 0 | 0 | 0 | 20 |
| `@tanstack/react-query` | 5.90.19 | 0 | 4 | 9 | 0 |
| `@nestjs/websockets` | 11.1.7 | 0 | 0 | 0 | 10 |
| `axios` | 1.13.2 | 0 | 7 | 0 | 3 |
| `nodemailer` | 7.0.10 | 0 | 0 | 0 | 7 |
| `date-fns` | 3.6.0, 4.1.0 | 0 | 0 | 0 | 6 |
| `@nestjs/testing` | 11.1.7 | 0 | 0 | 0 | 4 |
| `@nestjs/config` | 4.0.2 | 0 | 0 | 0 | 3 |
| `@nestjs/passport` | 11.0.5 | 0 | 0 | 0 | 3 |
| `rxjs` | 7.8.2 | 2 | 0 | 0 | 0 |
| `@nestjs/cli` | 11.0.10 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 11.2.3 | 0 | 0 | 0 | 1 |
| `@nestjs/cache-manager` | 3.0.1 | 0 | 0 | 0 | 0 |
| `@nestjs/schedule` | 6.1.0 | 0 | 0 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `multer` | 2.0.2 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `supertest` | 7.1.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.16 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **519** | **239** | **2,488** |

<details>
<summary>Results by rule (145 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 10 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 8 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 9 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 2 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 2 | 0 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 0 | 2 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 0 | 4 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 2 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 2 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 2 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 2 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 2 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 2 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 2 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 2 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 2 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 2 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 2 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 2 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 2 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 2 |
| [`IOREDIS-008`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Pipeline.ts#L255-L274) | 0 | 0 | 0 | 3 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 4 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 4 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 4 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 6 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 4 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 4 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 4 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 51 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 264 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 264 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 177 |
| [`NEST-INT-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-interceptors.decorator.ts#L35-L67) | 0 | 0 | 0 | 18 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-001`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L53-L63) | 0 | 0 | 0 | 9 |
| [`NEST-JWT-003`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L27-L37) | 0 | 0 | 0 | 5 |
| [`NEST-JWT-004`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.service.ts#L68-L117) | 0 | 0 | 0 | 1 |
| [`NEST-JWT-005`](https://github.com/nestjs/jwt/blob/b6e28a8a92a6779c265a3f90647174876cbc342f/lib/jwt.module.ts#L39-L70) | 0 | 0 | 0 | 5 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 78 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 78 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 78 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 78 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 78 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 86 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 51 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 61 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PASSPORT-001`](https://github.com/nestjs/passport/blob/6f1682366e3a1bf10016ebd2f15a8e512138bed3/lib/passport/passport.strategy.ts#L64-L80) | 0 | 0 | 0 | 3 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 3 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 1 |
| [`NEST-REFLECTOR-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L120-L129) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/abstract-instance-resolver.ts#L26-L33) | 0 | 0 | 0 | 2 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 2 |
| [`NEST-THROTTLE-005`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L45-L60) | 0 | 28 | 3 | 0 |
| [`NEST-THROTTLE-006`](https://github.com/nestjs/throttler/blob/919f9c7613d8eec5b991a1ec65630a506749d98d/src/throttler.decorator.ts#L25-L36) | 0 | 28 | 3 | 0 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 1 |
| [`NEST-WS-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 2 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 3 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 3 |
| [`NEST-WS-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/subscribe-message.decorator.ts#L8-L17) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 24 | 451 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 14 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 24 | 451 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 28 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 2 | 14 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 13 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 4 | 3 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 31 | 12 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 16 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 6 | 14 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 17 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 15 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 4 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 4 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 4 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 4 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 4 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 4 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 4 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 11 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 2 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 70 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 150 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 2 | 0 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 21 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 24 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 5 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 8 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 138 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cache-manager` 3.0.1 (rules cover 12.x), `@nestjs/cli` 11.0.10 (rules cover 12.x), `@nestjs/config` 4.0.2 (rules cover 12.x), `@nestjs/core` 11.1.7 (rules cover 12.x), `@nestjs/jwt` 11.0.1 (rules cover 12.x), `@nestjs/passport` 11.0.5 (rules cover 12.x), `@nestjs/schedule` 6.1.0 (rules cover 12.x), `@nestjs/swagger` 11.2.3 (rules cover 12.x), `@nestjs/testing` 11.1.7 (rules cover 12.x), `@nestjs/websockets` 11.1.7 (rules cover 12.x), `@prisma/client` 6.19.0, 6.19.1 (rules cover 7.x), `date-fns` 3.6.0 (rules cover 4.x), `helmet` 8.1.0 (rules cover 9.x), `ioredis` 5.9.0 (rules cover 6.x), `nodemailer` 7.0.10 (rules cover 10.x).
- **No matching code.** The rules for `cookie-parser`, `multer`, `passport`, `react-dom`, `supertest`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 103 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@eslint/eslintrc`, `@eslint/js`, `@nestjs-modules/mailer`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@next/bundle-analyzer`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-select`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tooltip`, `@socket.io/redis-adapter`, `@swc/cli`, `@swc/core`, `@tailwindcss/postcss`, `@types/bcryptjs`, `@types/canvas-confetti`, `@types/cheerio`, `@types/compression`, `@types/cookie-parser`, `@types/csurf`, `@types/express`, `@types/ioredis`, `@types/jest`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/passport-google-oauth20`, `@types/passport-jwt`, `@types/passport-linkedin-oauth2`, `@types/pdfkit`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/speakeasy`, `@types/supertest`, `@types/ua-parser-js`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `babel-plugin-react-compiler`, `baseline-browser-mapping`, `bcryptjs`, `cache-manager`, `canvas-confetti`, `cheerio`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `compression`, `concurrently`, `cross-env`, `csurf`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `file-type`, `framer-motion`, `globals`, `googleapis`, `handlebars`, `jest`, `lint-staged`, `lucide-react`, `nanoid`, `passport-google-oauth20`, `passport-jwt`, `passport-linkedin-oauth2`, `passport-oauth2`, `pdfkit`, `prettier`, `prisma`, `qrcode`, `react-is`, `recharts`, `reflect-metadata`, `sharp`, `socket.io-client`, `sonner`, `source-map-support`, `speakeasy`, `swagger-ui-express`, `tailwind-merge`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `tw-animate-css`, `typescript`, `typescript-eslint`, `ua-parser-js`, `uuid`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/1ih29c2002-max/ruknyio.git
cd ruknyio
git checkout aaabe8288e704c42796926d59a477ed69ef8d8c6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
