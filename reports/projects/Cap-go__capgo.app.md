# Cap-go/capgo.app

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [Cap-go/capgo.app](https://github.com/Cap-go/capgo.app) |
| Commit | [`baf455e`](https://github.com/Cap-go/capgo.app/tree/baf455e73c007651441a4399b9457bb6e8c51ca6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,141 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 8,462 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 3,745 | The code follows the rule |
| Open | 240 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4,476 | The rule does not concern this place or the installed version |
| **Total** | **8,462** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Cap-go__capgo.app.csv.gz](Cap-go__capgo.app.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `AWS-S3-006`, 1 place

| | |
|---|---|
| Rule | `AWS-S3-006` ([source](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83)) |
| Severity | Warning |
| Library | `@aws-sdk/client-s3` 3.1192.0 |
| Review | Confirmed by reading the code |

**Problem.** client.send(command) returns a Promise for the parsed command output; the client README consumes it with await (or .then) and wraps it in try/catch. An unawaited send discards both the parsed output and any S3ServiceException it rejects with.

**Fix.** Await the call and handle rejection: `try { const out = await client.send(new GetObjectCommand({ Bucket, Key })); } catch (e) { /* S3ServiceException */ }`.

<details>
<summary>The place</summary>

- [scripts/check\_r2.ts:72](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2.ts#L72)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 224 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| **Total** | **240** | |

<details>
<summary>All 240 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [.github/scripts/upload-r2-results.mjs:157](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/.github/scripts/upload-r2-results.mjs#L157) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [scripts/audit\_manifest\_filename\_encoding.ts:150](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_manifest_filename_encoding.ts#L150) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 3 | `AWS-S3-004` | [scripts/audit\_manifest\_filename\_encoding.ts:159](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_manifest_filename_encoding.ts#L159) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [scripts/audit\_recheck.ts:89](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_recheck.ts#L89) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 5 | `AWS-S3-004` | [scripts/audit\_recheck.ts:106](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_recheck.ts#L106) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 6 | `AWS-S3-004` | [scripts/audit\_storage.ts:458](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_storage.ts#L458) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 7 | `AWS-S3-004` | [scripts/audit\_storage.ts:514](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_storage.ts#L514) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 8 | `AWS-S3-004` | [scripts/check\_r2.ts:34](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2.ts#L34) | A condition decides whether @aws-sdk/client-s3#CopyObjectCommand runs |
| 9 | `AWS-S3-004` | [scripts/check\_r2.ts:66](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2.ts#L66) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 10 | `AWS-S3-004` | [scripts/check\_r2.ts:212](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2.ts#L212) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 11 | `AWS-S3-004` | [scripts/r2\_cleanup/1\_list\_r2\_files.ts:59](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/r2_cleanup/1_list_r2_files.ts#L59) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 12 | `AWS-S3-004` | [scripts/r2\_cleanup/1\_list\_r2\_files.ts:88](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/r2_cleanup/1_list_r2_files.ts#L88) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 13 | `AWS-S3-004` | [scripts/r2\_cleanup/2\_delete\_orphans.ts:45](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/r2_cleanup/2_delete_orphans.ts#L45) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 14 | `AWS-S3-004` | [scripts/r2\_cleanup/2\_delete\_orphans.ts:69](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/r2_cleanup/2_delete_orphans.ts#L69) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 15 | `AWS-S3-004` | [scripts/r2\_cleanup/2\_delete\_orphans.ts:88](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/r2_cleanup/2_delete_orphans.ts#L88) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 16 | `AWS-S3-004` | [scripts/r2\_cleanup/2\_delete\_orphans.ts:107](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/r2_cleanup/2_delete_orphans.ts#L107) | A condition decides whether @aws-sdk/client-s3#DeleteObjectsCommand runs |
| 17 | `AWS-S3-004` | [scripts/r2\_cleanup/2\_delete\_orphans.ts:131](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/r2_cleanup/2_delete_orphans.ts#L131) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 18 | `AWS-S3-005` | [.github/scripts/upload-r2-results.mjs:157](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/.github/scripts/upload-r2-results.mjs#L157) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 19 | `AWS-S3-005` | [scripts/audit\_manifest\_filename\_encoding.ts:150](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_manifest_filename_encoding.ts#L150) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 20 | `AWS-S3-005` | [scripts/audit\_manifest\_filename\_encoding.ts:159](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_manifest_filename_encoding.ts#L159) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 21 | `AWS-S3-005` | [scripts/audit\_recheck.ts:89](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_recheck.ts#L89) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 22 | `AWS-S3-005` | [scripts/audit\_recheck.ts:106](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_recheck.ts#L106) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 23 | `AWS-S3-005` | [scripts/audit\_storage.ts:514](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/audit_storage.ts#L514) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 24 | `AWS-S3-005` | [scripts/check\_r2.ts:34](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2.ts#L34) | A condition decides whether @aws-sdk/client-s3#CopyObjectCommand runs |
| 25 | `AWS-S3-005` | [scripts/check\_r2\_big\_files.ts:327](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2_big_files.ts#L327) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 26 | `AWS-S3-005` | [scripts/check\_r2\_big\_files.ts:902](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2_big_files.ts#L902) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 27 | `AWS-S3-005` | [scripts/check\_r2\_big\_files.ts:1270](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2_big_files.ts#L1270) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 28 | `AWS-S3-005` | [scripts/check\_r2\_big\_files.ts:1299](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2_big_files.ts#L1299) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 29 | `AWS-S3-005` | [scripts/check\_r2\_big\_files.ts:1435](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2_big_files.ts#L1435) | Cannot verify @aws-sdk/client-s3#CopyObjectCommand Key |
| 30 | `AWS-S3-005` | [scripts/check\_r2\_big\_files.ts:1566](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/check_r2_big_files.ts#L1566) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 31 | `HONO-019` | [supabase/functions/\_backend/utils/hono\_jwt.ts:103](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/supabase/functions/_backend/utils/hono_jwt.ts#L103) | A condition decides whether hono/jwt#verifyWithJwks runs |
| 32 | `JOSE-005` | [supabase/functions/\_backend/private/console\_data.ts:41](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/supabase/functions/_backend/private/console_data.ts#L41) | Unresolved argument of jose#decodeJwt |
| 33 | `JOSE-005` | [tests/build-logs-token.unit.test.ts:78](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/build-logs-token.unit.test.ts#L78) | Unresolved argument of jose#decodeJwt |
| 34 | `JOSE-005` | [tests/sql-data-client.ts:274](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/sql-data-client.ts#L274) | Unresolved argument of jose#decodeJwt |
| 35 | `JWT-002` | [cli/src/build/onboarding/android/service-account-validation.ts:118](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/cli/src/build/onboarding/android/service-account-validation.ts#L118) | Unresolved argument of jsonwebtoken#default.sign |
| 36 | `JWT-002` | [cli/src/build/onboarding/apple-api.ts:20](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/cli/src/build/onboarding/apple-api.ts#L20) | Unresolved argument of jsonwebtoken#default.sign |
| 37 | `REACT-013` | [cli/src/init/ui/app.tsx:166](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/cli/src/init/ui/app.tsx#L166) | Unresolved argument of react#useSyncExternalStore |
| 38 | `REACT-014` | [cli/src/init/ui/app.tsx:166](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/cli/src/init/ui/app.tsx#L166) | Unresolved argument of react#useSyncExternalStore |
| 39 | `VITE-007` | [vitest.config.cloudflare-plugin.ts:25](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/vitest.config.cloudflare-plugin.ts#L25) | Unresolved argument of vite#loadEnv |
| 40 | `VITE-007` | [vitest.config.cloudflare.ts:57](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/vitest.config.cloudflare.ts#L57) | Unresolved argument of vite#loadEnv |
| 41 | `VITE-007` | [vitest.config.ts:69](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/vitest.config.ts#L69) | Unresolved argument of vite#loadEnv |
| 42 | `VITE-007` | [vitest.config.unit.ts:98](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/vitest.config.unit.ts#L98) | Unresolved argument of vite#loadEnv |
| 43 | `VUE-004` | [tests/app-onboarding-progress-integration.unit.test.ts:202](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L202) | A condition decides whether vue#createApp runs |
| 44 | `VUE-004` | [tests/bundle-preview-frame.unit.test.ts:57](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/bundle-preview-frame.unit.test.ts#L57) | Unresolved argument of vue#createApp |
| 45 | `VUE-004` | [tests/mobile-onboarding-stepper-skip.unit.test.ts:105](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mobile-onboarding-stepper-skip.unit.test.ts#L105) | Unresolved argument of vue#createApp |
| 46 | `VUE-004` | [tests/navigation-link.unit.test.ts:107](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/navigation-link.unit.test.ts#L107) | Unresolved argument of vue#createApp |
| 47 | `VUE-004` | [tests/onboarding-product-rules.unit.test.ts:146](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/onboarding-product-rules.unit.test.ts#L146) | Unresolved argument of vue#createApp |
| 48 | `VUE-004` | [tests/product-rules-round5.unit.test.ts:113](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round5.unit.test.ts#L113) | Unresolved argument of vue#createApp |
| 49 | `VUE-004` | [tests/product-rules-round6.unit.test.ts:174](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round6.unit.test.ts#L174) | Unresolved argument of vue#createApp |
| 50 | `VUE-004` | [tests/product-rules-round7.unit.test.ts:225](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round7.unit.test.ts#L225) | Unresolved argument of vue#createApp |
| 51 | `VUE-004` | [tests/product-rules-round8.unit.test.ts:216](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round8.unit.test.ts#L216) | Unresolved argument of vue#createApp |
| 52 | `VUE-005` | [playwright/fixtures/email-verification.ts:96](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/email-verification.ts#L96) | Unresolved argument of vue#createApp |
| 53 | `VUE-005` | [playwright/fixtures/onboarding-setup.ts:563](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/onboarding-setup.ts#L563) | Unresolved argument of vue#createApp |
| 54 | `VUE-005` | [playwright/fixtures/toast-layout.ts:118](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/toast-layout.ts#L118) | Unresolved argument of vue#createApp |
| 55 | `VUE-005` | [src/main.ts:141](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/src/main.ts#L141) | Unresolved argument of vue#createApp |
| 56 | `VUE-005` | [tests/account-deletion-page.unit.test.ts:60](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/account-deletion-page.unit.test.ts#L60) | Unresolved argument of vue#createApp |
| 57 | `VUE-005` | [tests/alerts-menu.unit.test.ts:126](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/alerts-menu.unit.test.ts#L126) | Unresolved argument of vue#createApp |
| 58 | `VUE-005` | [tests/anchor-placement.unit.test.ts:43](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/anchor-placement.unit.test.ts#L43) | Unresolved argument of vue#createApp |
| 59 | `VUE-005` | [tests/anchor-placement.unit.test.ts:101](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/anchor-placement.unit.test.ts#L101) | Unresolved argument of vue#createApp |
| 60 | `VUE-005` | [tests/api-keys-cli-login-china.unit.test.ts:112](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/api-keys-cli-login-china.unit.test.ts#L112) | Unresolved argument of vue#createApp |
| 61 | `VUE-005` | [tests/apikey-hidden-scope-notice.unit.test.ts:223](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/apikey-hidden-scope-notice.unit.test.ts#L223) | Unresolved argument of vue#createApp |
| 62 | `VUE-005` | [tests/apikey-hidden-scope-notice.unit.test.ts:293](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/apikey-hidden-scope-notice.unit.test.ts#L293) | Unresolved argument of vue#createApp |
| 63 | `VUE-005` | [tests/apikey-hidden-scope-notice.unit.test.ts:307](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/apikey-hidden-scope-notice.unit.test.ts#L307) | Unresolved argument of vue#createApp |
| 64 | `VUE-005` | [tests/apikey-hidden-scope-notice.unit.test.ts:361](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/apikey-hidden-scope-notice.unit.test.ts#L361) | Unresolved argument of vue#createApp |
| 65 | `VUE-005` | [tests/app-layout-org-recovery.unit.test.ts:135](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-layout-org-recovery.unit.test.ts#L135) | Unresolved argument of vue#createApp |
| 66 | `VUE-005` | [tests/app-layout-org-recovery.unit.test.ts:168](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-layout-org-recovery.unit.test.ts#L168) | Unresolved argument of vue#createApp |
| 67 | `VUE-005` | [tests/app-layout-org-recovery.unit.test.ts:192](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-layout-org-recovery.unit.test.ts#L192) | Unresolved argument of vue#createApp |
| 68 | `VUE-005` | [tests/app-navigation-onboarding.unit.test.ts:92](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-navigation-onboarding.unit.test.ts#L92) | Unresolved argument of vue#createApp |
| 69 | `VUE-005` | [tests/app-onboarding-apikey-runtime.unit.test.ts:275](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-apikey-runtime.unit.test.ts#L275) | Unresolved argument of vue#createApp |
| 70 | `VUE-005` | [tests/app-onboarding-cli-progress-polling.unit.test.ts:25](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-cli-progress-polling.unit.test.ts#L25) | Unresolved argument of vue#createApp |
| 71 | `VUE-005` | [tests/app-onboarding-file-input.unit.test.ts:10](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-file-input.unit.test.ts#L10) | Unresolved argument of vue#createSSRApp |
| 72 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:202](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L202) | A condition decides whether vue#createApp runs |
| 73 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:220](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L220) | Unresolved argument of vue#createApp |
| 74 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:307](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L307) | Unresolved argument of vue#createApp |
| 75 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:353](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L353) | Unresolved argument of vue#createApp |
| 76 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:429](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L429) | Unresolved argument of vue#createApp |
| 77 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:529](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L529) | Unresolved argument of vue#createApp |
| 78 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:636](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L636) | Unresolved argument of vue#createApp |
| 79 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:725](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L725) | Unresolved argument of vue#createApp |
| 80 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:789](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L789) | Unresolved argument of vue#createApp |
| 81 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:846](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L846) | Unresolved argument of vue#createApp |
| 82 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:958](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L958) | Unresolved argument of vue#createApp |
| 83 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:1054](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L1054) | Unresolved argument of vue#createApp |
| 84 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:1170](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L1170) | Unresolved argument of vue#createApp |
| 85 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:1304](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L1304) | Unresolved argument of vue#createApp |
| 86 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:1418](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L1418) | Unresolved argument of vue#createApp |
| 87 | `VUE-005` | [tests/app-onboarding-progress-integration.unit.test.ts:1455](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L1455) | Unresolved argument of vue#createApp |
| 88 | `VUE-005` | [tests/before-unload-warning.unit.test.ts:9](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/before-unload-warning.unit.test.ts#L9) | Unresolved argument of vue#createApp |
| 89 | `VUE-005` | [tests/billing-currency-section.unit.test.ts:37](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/billing-currency-section.unit.test.ts#L37) | Unresolved argument of vue#createApp |
| 90 | `VUE-005` | [tests/billing-invoice-emails.unit.test.ts:22](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/billing-invoice-emails.unit.test.ts#L22) | Unresolved argument of vue#createApp |
| 91 | `VUE-005` | [tests/billing-page-race-guards.unit.test.ts:158](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/billing-page-race-guards.unit.test.ts#L158) | Unresolved argument of vue#createApp |
| 92 | `VUE-005` | [tests/billing-profile-section.unit.test.ts:27](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/billing-profile-section.unit.test.ts#L27) | Unresolved argument of vue#createApp |
| 93 | `VUE-005` | [tests/billing-subscription-discounts.unit.test.ts:22](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/billing-subscription-discounts.unit.test.ts#L22) | Unresolved argument of vue#createApp |
| 94 | `VUE-005` | [tests/breadcrumb-dropdown.unit.test.ts:20](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/breadcrumb-dropdown.unit.test.ts#L20) | Unresolved argument of vue#createApp |
| 95 | `VUE-005` | [tests/build-live-progress-china.unit.test.ts:77](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/build-live-progress-china.unit.test.ts#L77) | Unresolved argument of vue#createApp |
| 96 | `VUE-005` | [tests/build-signing-credentials-ui.unit.test.ts:114](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/build-signing-credentials-ui.unit.test.ts#L114) | Unresolved argument of vue#createApp |
| 97 | `VUE-005` | [tests/build-table-next-steps.unit.test.ts:73](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/build-table-next-steps.unit.test.ts#L73) | Unresolved argument of vue#createApp |
| 98 | `VUE-005` | [tests/build-table-next-steps.unit.test.ts:114](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/build-table-next-steps.unit.test.ts#L114) | Unresolved argument of vue#createApp |
| 99 | `VUE-005` | [tests/build-table-onboarding-access.unit.test.ts:58](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/build-table-onboarding-access.unit.test.ts#L58) | Unresolved argument of vue#createApp |
| 100 | `VUE-005` | [tests/builder-introduction-request.unit.test.ts:42](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/builder-introduction-request.unit.test.ts#L42) | Unresolved argument of vue#createApp |
| 101 | `VUE-005` | [tests/builder-introduction-request.unit.test.ts:58](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/builder-introduction-request.unit.test.ts#L58) | Unresolved argument of vue#createApp |
| 102 | `VUE-005` | [tests/builder-introduction-request.unit.test.ts:69](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/builder-introduction-request.unit.test.ts#L69) | Unresolved argument of vue#createApp |
| 103 | `VUE-005` | [tests/builder-introduction-request.unit.test.ts:82](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/builder-introduction-request.unit.test.ts#L82) | Unresolved argument of vue#createApp |
| 104 | `VUE-005` | [tests/builder-mcp-setup.unit.test.ts:19](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/builder-mcp-setup.unit.test.ts#L19) | Unresolved argument of vue#createApp |
| 105 | `VUE-005` | [tests/builder-setup-method-choice.unit.test.ts:49](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/builder-setup-method-choice.unit.test.ts#L49) | Unresolved argument of vue#createApp |
| 106 | `VUE-005` | [tests/bundle-compare-error-handling.unit.test.ts:94](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/bundle-compare-error-handling.unit.test.ts#L94) | Unresolved argument of vue#createApp |
| 107 | `VUE-005` | [tests/bundle-install-stats-panel.unit.test.ts:146](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/bundle-install-stats-panel.unit.test.ts#L146) | Unresolved argument of vue#createApp |
| 108 | `VUE-005` | [tests/bundle-manifest-pagination.unit.test.ts:122](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/bundle-manifest-pagination.unit.test.ts#L122) | Unresolved argument of vue#createApp |
| 109 | `VUE-005` | [tests/bundle-preview-frame.unit.test.ts:57](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/bundle-preview-frame.unit.test.ts#L57) | Unresolved argument of vue#createApp |
| 110 | `VUE-005` | [tests/changelog-links.unit.test.ts:23](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/changelog-links.unit.test.ts#L23) | Unresolved argument of vue#createApp |
| 111 | `VUE-005` | [tests/channel-animation-alignment.unit.test.ts:43](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-animation-alignment.unit.test.ts#L43) | Unresolved argument of vue#createApp |
| 112 | `VUE-005` | [tests/channel-create-onboarding-runtime.unit.test.ts:52](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-create-onboarding-runtime.unit.test.ts#L52) | Unresolved argument of vue#createApp |
| 113 | `VUE-005` | [tests/channel-create-onboarding-runtime.unit.test.ts:140](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-create-onboarding-runtime.unit.test.ts#L140) | Unresolved argument of vue#createApp |
| 114 | `VUE-005` | [tests/channel-create-onboarding-runtime.unit.test.ts:171](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-create-onboarding-runtime.unit.test.ts#L171) | Unresolved argument of vue#createApp |
| 115 | `VUE-005` | [tests/channel-create-onboarding-runtime.unit.test.ts:210](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-create-onboarding-runtime.unit.test.ts#L210) | Unresolved argument of vue#createApp |
| 116 | `VUE-005` | [tests/channel-create-onboarding-runtime.unit.test.ts:243](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-create-onboarding-runtime.unit.test.ts#L243) | Unresolved argument of vue#createApp |
| 117 | `VUE-005` | [tests/channel-create-onboarding-runtime.unit.test.ts:267](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-create-onboarding-runtime.unit.test.ts#L267) | Unresolved argument of vue#createApp |
| 118 | `VUE-005` | [tests/channel-record-deploy-refresh.unit.test.ts:67](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-record-deploy-refresh.unit.test.ts#L67) | Unresolved argument of vue#createApp |
| 119 | `VUE-005` | [tests/channel-rollout-ui.unit.test.ts:50](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-rollout-ui.unit.test.ts#L50) | Unresolved argument of vue#createApp |
| 120 | `VUE-005` | [tests/chart-card.unit.test.ts:15](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/chart-card.unit.test.ts#L15) | Unresolved argument of vue#createApp |
| 121 | `VUE-005` | [tests/dashboard-usage-loading.unit.test.ts:109](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/dashboard-usage-loading.unit.test.ts#L109) | Unresolved argument of vue#createApp |
| 122 | `VUE-005` | [tests/data-table-url.unit.test.ts:8](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/data-table-url.unit.test.ts#L8) | Unresolved argument of vue#createApp |
| 123 | `VUE-005` | [tests/date-range-picker-focus.unit.test.ts:29](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/date-range-picker-focus.unit.test.ts#L29) | Unresolved argument of vue#createApp |
| 124 | `VUE-005` | [tests/device-table-loading.unit.test.ts:36](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/device-table-loading.unit.test.ts#L36) | Unresolved argument of vue#createApp |
| 125 | `VUE-005` | [tests/dropdown-organization-skipped-name-gate.unit.test.ts:100](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/dropdown-organization-skipped-name-gate.unit.test.ts#L100) | Unresolved argument of vue#createApp |
| 126 | `VUE-005` | [tests/dual-onboarding-identity.unit.test.ts:38](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/dual-onboarding-identity.unit.test.ts#L38) | Unresolved argument of vue#createApp |
| 127 | `VUE-005` | [tests/failed-card-security-priority.unit.test.ts:64](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/failed-card-security-priority.unit.test.ts#L64) | Unresolved argument of vue#createApp |
| 128 | `VUE-005` | [tests/global-dashboard-charts.unit.test.ts:61](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/global-dashboard-charts.unit.test.ts#L61) | Unresolved argument of vue#createApp |
| 129 | `VUE-005` | [tests/global-dashboard-loading.unit.test.ts:78](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/global-dashboard-loading.unit.test.ts#L78) | Unresolved argument of vue#createApp |
| 130 | `VUE-005` | [tests/groups-rbac-guards.unit.test.ts:242](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/groups-rbac-guards.unit.test.ts#L242) | Unresolved argument of vue#createApp |
| 131 | `VUE-005` | [tests/groups-rbac-guards.unit.test.ts:307](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/groups-rbac-guards.unit.test.ts#L307) | Unresolved argument of vue#createApp |
| 132 | `VUE-005` | [tests/groups-rbac-guards.unit.test.ts:357](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/groups-rbac-guards.unit.test.ts#L357) | Unresolved argument of vue#createApp |
| 133 | `VUE-005` | [tests/groups-rbac-guards.unit.test.ts:406](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/groups-rbac-guards.unit.test.ts#L406) | Unresolved argument of vue#createApp |
| 134 | `VUE-005` | [tests/groups-rbac-guards.unit.test.ts:472](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/groups-rbac-guards.unit.test.ts#L472) | Unresolved argument of vue#createApp |
| 135 | `VUE-005` | [tests/groups-rbac-guards.unit.test.ts:537](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/groups-rbac-guards.unit.test.ts#L537) | Unresolved argument of vue#createApp |
| 136 | `VUE-005` | [tests/groups-rbac-guards.unit.test.ts:646](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/groups-rbac-guards.unit.test.ts#L646) | Unresolved argument of vue#createApp |
| 137 | `VUE-005` | [tests/mcp-connect-card.unit.test.ts:48](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mcp-connect-card.unit.test.ts#L48) | Unresolved argument of vue#createApp |
| 138 | `VUE-005` | [tests/mcp-connect-card.unit.test.ts:58](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mcp-connect-card.unit.test.ts#L58) | Unresolved argument of vue#createApp |
| 139 | `VUE-005` | [tests/mcp-connect-card.unit.test.ts:71](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mcp-connect-card.unit.test.ts#L71) | Unresolved argument of vue#createApp |
| 140 | `VUE-005` | [tests/members-loading.unit.test.ts:37](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/members-loading.unit.test.ts#L37) | Unresolved argument of vue#createApp |
| 141 | `VUE-005` | [tests/mobile-onboarding-stepper-skip.unit.test.ts:105](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mobile-onboarding-stepper-skip.unit.test.ts#L105) | Unresolved argument of vue#createApp |
| 142 | `VUE-005` | [tests/mobile-onboarding.unit.test.ts:577](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mobile-onboarding.unit.test.ts#L577) | Unresolved argument of vue#createApp |
| 143 | `VUE-005` | [tests/mobile-onboarding.unit.test.ts:1116](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mobile-onboarding.unit.test.ts#L1116) | Unresolved argument of vue#createApp |
| 144 | `VUE-005` | [tests/mobile-onboarding.unit.test.ts:1175](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mobile-onboarding.unit.test.ts#L1175) | Unresolved argument of vue#createApp |
| 145 | `VUE-005` | [tests/native-observe-stats-composable.unit.test.ts:142](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/native-observe-stats-composable.unit.test.ts#L142) | Unresolved argument of vue#createApp |
| 146 | `VUE-005` | [tests/native-observe-stats-composable.unit.test.ts:207](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/native-observe-stats-composable.unit.test.ts#L207) | Unresolved argument of vue#createApp |
| 147 | `VUE-005` | [tests/navigation-link.unit.test.ts:107](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/navigation-link.unit.test.ts#L107) | Unresolved argument of vue#createApp |
| 148 | `VUE-005` | [tests/oauth-and-agent-claim.unit.test.ts:80](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/oauth-and-agent-claim.unit.test.ts#L80) | Unresolved argument of vue#createApp |
| 149 | `VUE-005` | [tests/observe-errors-rate-limit.unit.test.ts:160](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/observe-errors-rate-limit.unit.test.ts#L160) | Unresolved argument of vue#createApp |
| 150 | `VUE-005` | [tests/onboarding-explore-layout.unit.test.ts:90](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/onboarding-explore-layout.unit.test.ts#L90) | Unresolved argument of vue#createApp |
| 151 | `VUE-005` | [tests/onboarding-explore-layout.unit.test.ts:112](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/onboarding-explore-layout.unit.test.ts#L112) | Unresolved argument of vue#createApp |
| 152 | `VUE-005` | [tests/onboarding-invitation-acceptance.unit.test.ts:55](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/onboarding-invitation-acceptance.unit.test.ts#L55) | Unresolved argument of vue#createApp |
| 153 | `VUE-005` | [tests/onboarding-name-page.unit.test.ts:64](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/onboarding-name-page.unit.test.ts#L64) | Unresolved argument of vue#createApp |
| 154 | `VUE-005` | [tests/onboarding-product-rules.unit.test.ts:146](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/onboarding-product-rules.unit.test.ts#L146) | Unresolved argument of vue#createApp |
| 155 | `VUE-005` | [tests/onboarding-profile.unit.test.ts:39](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/onboarding-profile.unit.test.ts#L39) | Unresolved argument of vue#createApp |
| 156 | `VUE-005` | [tests/onboarding-profile.unit.test.ts:517](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/onboarding-profile.unit.test.ts#L517) | Unresolved argument of vue#createApp |
| 157 | `VUE-005` | [tests/org-usage-unknown-reads.unit.test.ts:219](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/org-usage-unknown-reads.unit.test.ts#L219) | Unresolved argument of vue#createApp |
| 158 | `VUE-005` | [tests/organization-onboarding-logo-upload.unit.test.ts:92](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/organization-onboarding-logo-upload.unit.test.ts#L92) | Unresolved argument of vue#createApp |
| 159 | `VUE-005` | [tests/organization-onboarding-logo-upload.unit.test.ts:125](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/organization-onboarding-logo-upload.unit.test.ts#L125) | Unresolved argument of vue#createApp |
| 160 | `VUE-005` | [tests/organization-onboarding-logo-upload.unit.test.ts:166](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/organization-onboarding-logo-upload.unit.test.ts#L166) | Unresolved argument of vue#createApp |
| 161 | `VUE-005` | [tests/organization-switcher-performance.unit.test.ts:98](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/organization-switcher-performance.unit.test.ts#L98) | Unresolved argument of vue#createApp |
| 162 | `VUE-005` | [tests/organizations-page.unit.test.ts:119](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/organizations-page.unit.test.ts#L119) | Unresolved argument of vue#createApp |
| 163 | `VUE-005` | [tests/product-rules-round5.unit.test.ts:113](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round5.unit.test.ts#L113) | Unresolved argument of vue#createApp |
| 164 | `VUE-005` | [tests/product-rules-round6.unit.test.ts:174](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round6.unit.test.ts#L174) | Unresolved argument of vue#createApp |
| 165 | `VUE-005` | [tests/product-rules-round7.unit.test.ts:225](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round7.unit.test.ts#L225) | Unresolved argument of vue#createApp |
| 166 | `VUE-005` | [tests/product-rules-round8.unit.test.ts:216](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round8.unit.test.ts#L216) | Unresolved argument of vue#createApp |
| 167 | `VUE-005` | [tests/release-live-panel-empty-state.unit.test.ts:138](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/release-live-panel-empty-state.unit.test.ts#L138) | Unresolved argument of vue#createApp |
| 168 | `VUE-005` | [tests/resend-email-page.unit.test.ts:74](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/resend-email-page.unit.test.ts#L74) | Unresolved argument of vue#createApp |
| 169 | `VUE-005` | [tests/scan-scanner-lifecycle.unit.test.ts:77](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/scan-scanner-lifecycle.unit.test.ts#L77) | Unresolved argument of vue#createApp |
| 170 | `VUE-005` | [tests/section-intro.unit.test.ts:24](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/section-intro.unit.test.ts#L24) | Unresolved argument of vue#createApp |
| 171 | `VUE-005` | [tests/sidebar-navigation.unit.test.ts:148](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/sidebar-navigation.unit.test.ts#L148) | Unresolved argument of vue#createApp |
| 172 | `VUE-005` | [tests/simulator-session-card.unit.test.ts:65](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/simulator-session-card.unit.test.ts#L65) | Unresolved argument of vue#createApp |
| 173 | `VUE-005` | [tests/simulator-session-card.unit.test.ts:87](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/simulator-session-card.unit.test.ts#L87) | Unresolved argument of vue#createApp |
| 174 | `VUE-005` | [tests/simulator-session-card.unit.test.ts:101](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/simulator-session-card.unit.test.ts#L101) | Unresolved argument of vue#createApp |
| 175 | `VUE-005` | [tests/simulator-session-card.unit.test.ts:115](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/simulator-session-card.unit.test.ts#L115) | Unresolved argument of vue#createApp |
| 176 | `VUE-005` | [tests/simulator-session-card.unit.test.ts:144](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/simulator-session-card.unit.test.ts#L144) | Unresolved argument of vue#createApp |
| 177 | `VUE-005` | [tests/simulator-session-card.unit.test.ts:176](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/simulator-session-card.unit.test.ts#L176) | Unresolved argument of vue#createApp |
| 178 | `VUE-005` | [tests/simulator-session-card.unit.test.ts:201](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/simulator-session-card.unit.test.ts#L201) | Unresolved argument of vue#createApp |
| 179 | `VUE-005` | [tests/steps-build-china.unit.test.ts:101](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/steps-build-china.unit.test.ts#L101) | Unresolved argument of vue#createApp |
| 180 | `VUE-005` | [tests/steps-build-variants.unit.test.ts:94](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/steps-build-variants.unit.test.ts#L94) | Unresolved argument of vue#createApp |
| 181 | `VUE-005` | [tests/trial-card-prompt-stacking.unit.test.ts:65](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/trial-card-prompt-stacking.unit.test.ts#L65) | Unresolved argument of vue#createApp |
| 182 | `VUE-005` | [tests/use-native-chrome.unit.test.ts:178](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/use-native-chrome.unit.test.ts#L178) | Unresolved argument of vue#createApp |
| 183 | `VUE-005` | [tests/use-native-chrome.unit.test.ts:252](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/use-native-chrome.unit.test.ts#L252) | Unresolved argument of vue#createApp |
| 184 | `VUE-005` | [tests/use-native-chrome.unit.test.ts:279](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/use-native-chrome.unit.test.ts#L279) | Unresolved argument of vue#createApp |
| 185 | `VUE-005` | [tests/use-native-chrome.unit.test.ts:307](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/use-native-chrome.unit.test.ts#L307) | Unresolved argument of vue#createApp |
| 186 | `VUE-006` | [tests/app-onboarding-progress-integration.unit.test.ts:205](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-progress-integration.unit.test.ts#L205) | A condition decides whether vue#createApp runs |
| 187 | `VUE-007` | [playwright/fixtures/email-verification.ts:97](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/email-verification.ts#L97) | Unresolved argument of vue#createApp |
| 188 | `VUE-007` | [playwright/fixtures/email-verification.ts:98](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/email-verification.ts#L98) | Unresolved argument of vue#createApp |
| 189 | `VUE-007` | [playwright/fixtures/email-verification.ts:99](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/email-verification.ts#L99) | Unresolved argument of vue#createApp |
| 190 | `VUE-007` | [playwright/fixtures/onboarding-setup.ts:626](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/onboarding-setup.ts#L626) | Unresolved argument of vue#createApp |
| 191 | `VUE-007` | [playwright/fixtures/onboarding-setup.ts:676](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/onboarding-setup.ts#L676) | Unresolved argument of vue#createApp |
| 192 | `VUE-007` | [playwright/fixtures/onboarding-setup.ts:696](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/onboarding-setup.ts#L696) | Unresolved argument of vue#createApp |
| 193 | `VUE-007` | [playwright/fixtures/toast-layout.ts:133](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/toast-layout.ts#L133) | Unresolved argument of vue#createApp |
| 194 | `VUE-007` | [playwright/fixtures/toast-layout.ts:134](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/playwright/fixtures/toast-layout.ts#L134) | Unresolved argument of vue#createApp |
| 195 | `VUE-007` | [src/main.ts:355](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/src/main.ts#L355) | Unresolved argument of vue#createApp |
| 196 | `VUE-007` | [tests/app-table.unit.test.ts:71](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-table.unit.test.ts#L71) | Unresolved argument of vue#createApp |
| 197 | `VUE-007` | [tests/billing-retention-annual.unit.test.ts:93](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/billing-retention-annual.unit.test.ts#L93) | Unresolved argument of vue#createApp |
| 198 | `VUE-007` | [tests/bundle-preview-frame.unit.test.ts:58](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/bundle-preview-frame.unit.test.ts#L58) | Unresolved argument of vue#createApp |
| 199 | `VUE-007` | [tests/channel-rollout-ui.unit.test.ts:51](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-rollout-ui.unit.test.ts#L51) | Unresolved argument of vue#createApp |
| 200 | `VUE-007` | [tests/channel-rollout-ui.unit.test.ts:52](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/channel-rollout-ui.unit.test.ts#L52) | Unresolved argument of vue#createApp |
| 201 | `VUE-007` | [tests/chart-card.unit.test.ts:22](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/chart-card.unit.test.ts#L22) | Unresolved argument of vue#createApp |
| 202 | `VUE-007` | [tests/cli-login-page.unit.test.ts:69](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/cli-login-page.unit.test.ts#L69) | Unresolved argument of vue#createApp |
| 203 | `VUE-007` | [tests/data-table-url.unit.test.ts:15](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/data-table-url.unit.test.ts#L15) | Unresolved argument of vue#createApp |
| 204 | `VUE-007` | [tests/date-range-picker-focus.unit.test.ts:30](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/date-range-picker-focus.unit.test.ts#L30) | Unresolved argument of vue#createApp |
| 205 | `VUE-007` | [tests/dropdown-organization-skipped-name-gate.unit.test.ts:101](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/dropdown-organization-skipped-name-gate.unit.test.ts#L101) | Unresolved argument of vue#createApp |
| 206 | `VUE-007` | [tests/members-loading.unit.test.ts:38](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/members-loading.unit.test.ts#L38) | Unresolved argument of vue#createApp |
| 207 | `VUE-007` | [tests/members-loading.unit.test.ts:39](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/members-loading.unit.test.ts#L39) | Unresolved argument of vue#createApp |
| 208 | `VUE-007` | [tests/product-rules-round5.unit.test.ts:114](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round5.unit.test.ts#L114) | Unresolved argument of vue#createApp |
| 209 | `VUE-007` | [tests/product-rules-round5.unit.test.ts:115](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round5.unit.test.ts#L115) | Unresolved argument of vue#createApp |
| 210 | `VUE-007` | [tests/product-rules-round6.unit.test.ts:176](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round6.unit.test.ts#L176) | Unresolved argument of vue#createApp |
| 211 | `VUE-007` | [tests/product-rules-round6.unit.test.ts:177](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round6.unit.test.ts#L177) | Unresolved argument of vue#createApp |
| 212 | `VUE-007` | [tests/product-rules-round7.unit.test.ts:226](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round7.unit.test.ts#L226) | Unresolved argument of vue#createApp |
| 213 | `VUE-007` | [tests/product-rules-round7.unit.test.ts:227](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round7.unit.test.ts#L227) | Unresolved argument of vue#createApp |
| 214 | `VUE-007` | [tests/product-rules-round8.unit.test.ts:217](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round8.unit.test.ts#L217) | Unresolved argument of vue#createApp |
| 215 | `VUE-007` | [tests/product-rules-round8.unit.test.ts:218](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/product-rules-round8.unit.test.ts#L218) | Unresolved argument of vue#createApp |
| 216 | `VUE-007` | [tests/resend-email-page.unit.test.ts:75](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/resend-email-page.unit.test.ts#L75) | Unresolved argument of vue#createApp |
| 217 | `VUE-007` | [tests/scan-scanner-lifecycle.unit.test.ts:78](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/scan-scanner-lifecycle.unit.test.ts#L78) | Unresolved argument of vue#createApp |
| 218 | `VUE-007` | [tests/spinner-accessibility.unit.test.ts:19](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/spinner-accessibility.unit.test.ts#L19) | Unresolved argument of vue#createApp |
| 219 | `VUE-007` | [tests/trial-card-form.unit.test.ts:43](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/trial-card-form.unit.test.ts#L43) | Unresolved argument of vue#createApp |
| 220 | `VUE-008` | [src/composables/useNativeChrome.ts:486](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/src/composables/useNativeChrome.ts#L486) | A condition decides whether vue#watch runs |
| 221 | `VUE-008` | [tests/organization-store-delete.unit.test.ts:363](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/organization-store-delete.unit.test.ts#L363) | Unresolved argument of vue#watch |
| 222 | `VUE-008` | [tests/organization-store-delete.unit.test.ts:510](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/organization-store-delete.unit.test.ts#L510) | Unresolved argument of vue#watch |
| 223 | `VUE-010` | [src/services/imageCache.ts:30](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/src/services/imageCache.ts#L30) | Unresolved argument of vue#reactive |
| 224 | `VUE-010` | [tests/alerts-menu.unit.test.ts:21](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/alerts-menu.unit.test.ts#L21) | Unresolved argument of vue#reactive |
| 225 | `VUE-010` | [tests/app-onboarding-apikey-runtime.unit.test.ts:210](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/app-onboarding-apikey-runtime.unit.test.ts#L210) | Unresolved argument of vue#reactive |
| 226 | `VUE-010` | [tests/data-table-url.unit.test.ts:7](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/data-table-url.unit.test.ts#L7) | Unresolved argument of vue#reactive |
| 227 | `VUE-010` | [tests/global-dashboard-loading.unit.test.ts:21](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/global-dashboard-loading.unit.test.ts#L21) | Unresolved argument of vue#reactive |
| 228 | `VUE-010` | [tests/sidebar-navigation.unit.test.ts:21](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/sidebar-navigation.unit.test.ts#L21) | Unresolved argument of vue#reactive |
| 229 | `VUE-010` | [tests/use-native-chrome.unit.test.ts:88](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/use-native-chrome.unit.test.ts#L88) | Unresolved argument of vue#reactive |
| 230 | `ZOD-001` | [supabase/functions/\_backend/mcp/tools.ts:113](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/supabase/functions/_backend/mcp/tools.ts#L113) | A condition decides whether zod#z.record runs |
| 231 | `ZOD-001` | [tests/mcp-output-schemas.unit.test.ts:585](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mcp-output-schemas.unit.test.ts#L585) | Unresolved argument of zod#z.record |
| 232 | `ZOD-001` | [tests/mcp-output-schemas.unit.test.ts:599](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mcp-output-schemas.unit.test.ts#L599) | A condition decides whether zod#z.record runs |
| 233 | `ZOD-027` | [cli/src/mcp/server.ts:247](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/cli/src/mcp/server.ts#L247) | A condition decides whether zod#z.object runs |
| 234 | `ZOD-027` | [supabase/functions/\_backend/mcp/tools.ts:233](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/supabase/functions/_backend/mcp/tools.ts#L233) | A condition decides whether zod#z.object runs |
| 235 | `ZOD-027` | [supabase/functions/\_backend/mcp/tools.ts:234](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/supabase/functions/_backend/mcp/tools.ts#L234) | A condition decides whether zod#z.object runs |
| 236 | `ZOD-027` | [supabase/functions/\_backend/mcp/tools.ts:1418](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/supabase/functions/_backend/mcp/tools.ts#L1418) | Unresolved argument of zod#z.object |
| 237 | `ZOD-029` | [scripts/deploy-state.ts:157](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/scripts/deploy-state.ts#L157) | Unresolved argument of zod#z.enum |
| 238 | `ZOD-056` | [supabase/functions/\_backend/mcp/tools.ts:113](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/supabase/functions/_backend/mcp/tools.ts#L113) | A condition decides whether zod#z.string runs |
| 239 | `ZOD-056` | [tests/mcp-output-schemas.unit.test.ts:585](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mcp-output-schemas.unit.test.ts#L585) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |
| 240 | `ZOD-056` | [tests/mcp-output-schemas.unit.test.ts:599](https://github.com/Cap-go/capgo.app/blob/baf455e73c007651441a4399b9457bb6e8c51ca6/tests/mcp-output-schemas.unit.test.ts#L599) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.12 | 0 | 0 | 0 | 4,405 |
| `zod` | 4.6.7 | 0 | 3,039 | 11 | 0 |
| `vue` | 3.5.47 | 0 | 442 | 187 | 0 |
| `react` | 19.2.8 | 0 | 187 | 2 | 0 |
| `@aws-sdk/client-s3` | 3.1192.0 | 1 | 34 | 30 | 14 |
| `stripe` | 22.3.2 | 0 | 0 | 0 | 57 |
| `jose` | 6.3.1 | 0 | 20 | 3 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 15 | 2 | 0 |
| `vite` | 8.4.4 | 0 | 4 | 4 | 0 |
| `hono` | 5.0.0 | 0 | 4 | 1 | 0 |
| `drizzle-orm` | 1.0.0-rc.6 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **3,745** | **240** | **4,476** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 8 | 17 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 13 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 1 | 18 | 0 | 6 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 8 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 8 |
| [`HONO-003`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/validator/validator.ts#L167-L174) | 0 | 1 | 0 | 0 |
| [`HONO-005`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jws.ts#L221-L222) | 0 | 3 | 0 | 0 |
| [`HONO-019`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L263-L265) | 0 | 0 | 1 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 3 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 18 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 19 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 59 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 108 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 7 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 7 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 7 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 7 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 7 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 16 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 2 |
| [`STRIPE-019`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 1 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 4 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 4 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 393 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1,297 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 367 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2,055 |
| [`VITEST-005`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L241-L270) | 0 | 0 | 0 | 43 |
| [`VITEST-006`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/docs/guide/migration/index.md#L380-L400) | 0 | 0 | 0 | 2 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 248 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 152 | 9 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 27 | 134 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 77 | 1 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 33 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 47 | 3 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 94 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 41 | 7 | 0 |
| [`VUE-011`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiAsyncComponent.ts#L47-L65) | 0 | 4 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 32 | 3 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 29 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 469 | 4 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 180 | 1 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 163 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2,159 | 3 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 1.0.0-rc.6 (rules cover 0.x), `stripe` 22.3.2 (rules cover 23.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 249 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@antfu/eslint-config`, `@bradenmacdonald/s3-lite-client`, `@capacitor/action-sheet`, `@capacitor/android`, `@capacitor/app`, `@capacitor/app-launcher`, `@capacitor/browser`, `@capacitor/camera`, `@capacitor/cli`, `@capacitor/clipboard`, `@capacitor/core`, `@capacitor/device`, `@capacitor/dialog`, `@capacitor/filesystem`, `@capacitor/geolocation`, `@capacitor/haptics`, `@capacitor/ios`, `@capacitor/keyboard`, `@capacitor/local-notifications`, `@capacitor/motion`, `@capacitor/network`, `@capacitor/preferences`, `@capacitor/push-notifications`, `@capacitor/screen-reader`, `@capacitor/share`, `@capacitor/splash-screen`, `@capacitor/status-bar`, `@capacitor/text-zoom`, `@capacitor/toast`, `@capgo/camera-preview`, `@capgo/capacitor-accelerometer`, `@capgo/capacitor-age-range`, `@capgo/capacitor-alarm`, `@capgo/capacitor-android-age-signals`, `@capgo/capacitor-android-inline-install`, `@capgo/capacitor-android-kiosk`, `@capgo/capacitor-android-sms-retriever`, `@capgo/capacitor-app-attest`, `@capgo/capacitor-asset-cache`, `@capgo/capacitor-audio-recorder`, `@capgo/capacitor-audio-session`, `@capgo/capacitor-autofill-save-password`, `@capgo/capacitor-background-task`, `@capgo/capacitor-barometer`, `@capgo/capacitor-bluetooth-low-energy`, `@capgo/capacitor-brightness`, `@capgo/capacitor-calendar`, `@capgo/capacitor-compass`, `@capgo/capacitor-contacts`, `@capgo/capacitor-crisp`, `@capgo/capacitor-data-storage-sqlite`, `@capgo/capacitor-date-picker`, `@capgo/capacitor-device-info`, `@capgo/capacitor-device-integrity`, `@capgo/capacitor-document-scanner`, `@capgo/capacitor-downloader`, `@capgo/capacitor-env`, `@capgo/capacitor-fast-sql`, `@capgo/capacitor-file`, `@capgo/capacitor-file-compressor`, `@capgo/capacitor-file-picker`, `@capgo/capacitor-file-sharer`, `@capgo/capacitor-flash`, `@capgo/capacitor-home-indicator`, `@capgo/capacitor-in-app-review`, `@capgo/capacitor-inappbrowser`, `@capgo/capacitor-install-referrer`, `@capgo/capacitor-intent-launcher`, `@capgo/capacitor-intercom`, `@capgo/capacitor-is-root`, `@capgo/capacitor-ivs-player`, `@capgo/capacitor-jw-player`, `@capgo/capacitor-keep-awake`, `@capgo/capacitor-launch-navigator`, `@capgo/capacitor-light-sensor`, `@capgo/capacitor-llm`, `@capgo/capacitor-media-session`, `@capgo/capacitor-mock-location-detector`, `@capgo/capacitor-mqtt`, `@capgo/capacitor-mute`, `@capgo/capacitor-mux-player`, `@capgo/capacitor-native-audio`, `@capgo/capacitor-native-biometric`, `@capgo/capacitor-native-loader`, `@capgo/capacitor-native-market`, `@capgo/capacitor-native-navigation`, `@capgo/capacitor-nativegeocoder`, `@capgo/capacitor-navigation-bar`, `@capgo/capacitor-network-diagnostics`, `@capgo/capacitor-nfc`, `@capgo/capacitor-pdf-generator`, `@capgo/capacitor-pdf-viewer`, `@capgo/capacitor-pedometer`, `@capgo/capacitor-permissions`, `@capgo/capacitor-persistent-account`, `@capgo/capacitor-pretty-toast`, `@capgo/capacitor-printer`, `@capgo/capacitor-privacy-screen`, `@capgo/capacitor-proximity`, `@capgo/capacitor-recaptcha`, `@capgo/capacitor-ricoh360`, `@capgo/capacitor-rudderstack`, `@capgo/capacitor-screen-orientation`, `@capgo/capacitor-screen-recorder`, `@capgo/capacitor-shake`, `@capgo/capacitor-sheets`, `@capgo/capacitor-sim`, `@capgo/capacitor-speech-recognition`, `@capgo/capacitor-speech-synthesis`, `@capgo/capacitor-textinteraction`, `@capgo/capacitor-transitions`, `@capgo/capacitor-updater`, `@capgo/capacitor-uploader`, `@capgo/capacitor-uwb`, `@capgo/capacitor-video-player`, `@capgo/capacitor-video-thumbnails`, `@capgo/capacitor-volume-buttons`, `@capgo/capacitor-webview-crash`, `@capgo/capacitor-webview-guardian`, `@capgo/capacitor-webview-version-checker`, `@capgo/capacitor-wifi`, `@capgo/capacitor-youtube-player`, `@capgo/capacitor-zebra-datawedge`, `@capgo/capacitor-zip`, `@capgo/find-package-manager`, `@clack/prompts`, `@cloudflare/config`, `@cloudflare/containers`, `@cloudflare/workers-types`, `@codspeed/vitest-plugin`, `@e18e/eslint-plugin`, `@electric-sql/pglite`, `@eslint-community/eslint-plugin-eslint-comments`, `@fontsource-variable/inter`, `@inkjs/ui`, `@intlify/unplugin-vue-i18n`, `@manypkg/tools`, `@modelcontextprotocol/client`, `@modelcontextprotocol/sdk`, `@modelcontextprotocol/server`, `@pinia/colada`, `@playwright/test`, `@rrweb/types`, `@sauber/table`, `@sinonjs/fake-timers`, `@standard-schema/spec`, `@std/semver`, `@stripe/stripe-js`, `@stylistic/eslint-plugin`, `@supabase/postgrest-js`, `@tailwindcss/vite`, `@tanstack/intent`, `@types/bun`, `@types/cross-spawn`, `@types/jsonwebtoken`, `@types/node`, `@types/node-forge`, `@types/pdfmake`, `@types/qrcode`, `@types/react`, `@types/tmp`, `@types/ws`, `@typescript/native`, `@vitejs/plugin-vue`, `@vitest/coverage-v8`, `@vitest/ui`, `@vue/compiler-dom`, `@vue/compiler-sfc`, `@vuepic/vue-datepicker`, `@vueuse/core`, `@xmldom/xmldom`, `@xterm/addon-serialize`, `@xterm/headless`, `adm-zip`, `agent-cli-detector`, `agents`, `aws4fetch`, `better-qr`, `cf`, `chart.js`, `ci-info`, `commander`, `cross-spawn`, `daisyui`, `dayjs`, `deepsec`, `discord-api-types`, `dompurify`, `dotenv`, `emulate`, `esbuild`, `eslint`, `eslint-plugin-antfu`, `eslint-plugin-command`, `eslint-plugin-format`, `eslint-plugin-jsdoc`, `eslint-plugin-n`, `eslint-plugin-perfectionist`, `eslint-plugin-regexp`, `eslint-plugin-unused-imports`, `gsap`, `happy-dom`, `ink`, `ink-spinner`, `knip`, `libpg-query`, `liquidjs`, `micromatch`, `miniflare`, `node-forge`, `open`, `oxlint`, `oxlint-plugin-vize`, `partysocket`, `pdfjs-dist`, `pdfmake`, `pinia`, `pixelmatch`, `pngjs`, `postcss-html`, `qrcode`, `reylo`, `rrweb-snapshot`, `simple-git-hooks`, `string-width`, `stylelint`, `supabase`, `systomic`, `tinbase`, `tmp`, `tus-js-client`, `typescript`, `unplugin-auto-import`, `unplugin-vue-components`, `unplugin-vue-macros`, `vite-plugin-devtools-json`, `vite-plugin-environment`, `vite-plugin-vue-devtools`, `vite-plugin-vue-layouts`, `vue-chartjs`, `vue-i18n`, `vue-router`, `vue-sonner`, `vue-tsc`, `worker-mailer`, `wrangler`, `ws`, `yaml`, `zod-compiler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Cap-go/capgo.app.git
cd capgo.app
git checkout baf455e73c007651441a4399b9457bb6e8c51ca6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
