# Globussoft-Technologies/caratflow

The scan reported no problems. 112 of the 15,990 checks stayed open.

| | |
|---|---|
| Project | [Globussoft-Technologies/caratflow](https://github.com/Globussoft-Technologies/caratflow), "CaratFlow - Jewelry ERP System" |
| Commit | [`2673989`](https://github.com/Globussoft-Technologies/caratflow/tree/267398979ae3d93848cd4698f738ed9e6cd98a0b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,328 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 15,990 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4,928 | The code follows the rule |
| Open | 112 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 10,950 | The rule does not concern this place or the installed version |
| **Total** | **15,990** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Globussoft-Technologies__caratflow.csv.gz](Globussoft-Technologies__caratflow.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 72 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 21 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 19 | It comes from other components or from a condition. |
| **Total** | **112** | |

<details>
<summary>All 112 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [apps/api/src/modules/platform/platform.file.service.ts:126](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/platform.file.service.ts#L126) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 2 | `AWS-S3-004` | [apps/api/src/modules/platform/platform.file.service.ts:137](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/platform.file.service.ts#L137) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 3 | `AWS-S3-004` | [apps/api/src/modules/platform/platform.file.service.ts:302](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/platform.file.service.ts#L302) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [apps/api/src/modules/platform/platform.file.service.ts:330](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/platform.file.service.ts#L330) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [apps/api/src/modules/platform/platform.file.service.ts:340](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/platform.file.service.ts#L340) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-005` | [apps/api/src/modules/platform/platform.file.service.ts:126](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/platform.file.service.ts#L126) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 7 | `AWS-S3-005` | [apps/api/src/modules/platform/platform.file.service.ts:137](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/platform.file.service.ts#L137) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 8 | `AWS-S3-005` | [apps/api/src/modules/platform/platform.file.service.ts:302](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/platform.file.service.ts#L302) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 9 | `AWS-S3-005` | [apps/api/src/modules/platform/platform.file.service.ts:330](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/platform.file.service.ts#L330) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 10 | `AWS-S3-005` | [apps/api/src/modules/platform/platform.file.service.ts:340](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/platform.file.service.ts#L340) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 11 | `DATEFNS-008` | [packages/ui/src/components/date-picker.tsx:40](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/packages/ui/src/components/date-picker.tsx#L40) | A condition decides whether date-fns#format runs |
| 12 | `DATEFNS-008` | [packages/ui/src/components/date-picker.tsx:101](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/packages/ui/src/components/date-picker.tsx#L101) | A condition decides whether date-fns#format runs |
| 13 | `DATEFNS-008` | [packages/ui/src/components/date-picker.tsx:101](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/packages/ui/src/components/date-picker.tsx#L101) | A condition decides whether date-fns#format runs |
| 14 | `JWT-002` | [apps/api/src/auth/\_\_tests\_\_/b2c-auth.guard.spec.ts:32](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/__tests__/b2c-auth.guard.spec.ts#L32) | Unresolved condition argument of jsonwebtoken#sign |
| 15 | `JWT-002` | [apps/api/src/auth/auth.b2c.service.ts:513](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/auth.b2c.service.ts#L513) | Unresolved argument of jsonwebtoken#sign |
| 16 | `JWT-002` | [apps/api/src/auth/auth.service.ts:312](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/auth.service.ts#L312) | Unresolved argument of jsonwebtoken#sign |
| 17 | `JWT-002` | [apps/api/src/common/\_\_tests\_\_/tenant.middleware.spec.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/__tests__/tenant.middleware.spec.ts#L34) | Unresolved condition argument of jsonwebtoken#sign |
| 18 | `JWT-003` | [apps/api/src/\_\_tests\_\_/auth.test.ts:98](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/__tests__/auth.test.ts#L98) | Unresolved argument of jsonwebtoken#verify |
| 19 | `JWT-003` | [apps/api/src/auth/\_\_tests\_\_/auth.service.spec.ts:336](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/__tests__/auth.service.spec.ts#L336) | Unresolved argument of jsonwebtoken#verify |
| 20 | `JWT-003` | [apps/api/src/auth/\_\_tests\_\_/auth.service.spec.ts:350](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/__tests__/auth.service.spec.ts#L350) | Unresolved argument of jsonwebtoken#verify |
| 21 | `JWT-003` | [apps/api/src/auth/b2c-auth.guard.ts:54](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/b2c-auth.guard.ts#L54) | Unresolved argument of jsonwebtoken#verify |
| 22 | `JWT-003` | [apps/api/src/common/tenant.middleware.ts:35](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/tenant.middleware.ts#L35) | A condition decides whether jsonwebtoken#verify runs |
| 23 | `JWT-003` | [apps/api/src/modules/platform/realtime.gateway.ts:91](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/realtime.gateway.ts#L91) | Unresolved argument of jsonwebtoken#verify |
| 24 | `JWT-003` | [apps/api/src/trpc/trpc.controller.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/trpc/trpc.controller.ts#L34) | A condition decides whether jsonwebtoken#verify runs |
| 25 | `JWT-004` | [apps/api/src/\_\_tests\_\_/auth.test.ts:98](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/__tests__/auth.test.ts#L98) | Unresolved argument of jsonwebtoken#verify |
| 26 | `JWT-004` | [apps/api/src/auth/\_\_tests\_\_/auth.service.spec.ts:336](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/__tests__/auth.service.spec.ts#L336) | Unresolved argument of jsonwebtoken#verify |
| 27 | `JWT-004` | [apps/api/src/auth/b2c-auth.guard.ts:54](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/b2c-auth.guard.ts#L54) | Unresolved argument of jsonwebtoken#verify |
| 28 | `JWT-004` | [apps/api/src/common/tenant.middleware.ts:35](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/tenant.middleware.ts#L35) | A condition decides whether jsonwebtoken#verify runs |
| 29 | `JWT-004` | [apps/api/src/modules/platform/realtime.gateway.ts:91](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/modules/platform/realtime.gateway.ts#L91) | Unresolved argument of jsonwebtoken#verify |
| 30 | `JWT-004` | [apps/api/src/trpc/trpc.controller.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/trpc/trpc.controller.ts#L34) | A condition decides whether jsonwebtoken#verify runs |
| 31 | `JWT-006` | [apps/api/src/auth/\_\_tests\_\_/b2c-auth.guard.spec.ts:32](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/__tests__/b2c-auth.guard.spec.ts#L32) | Cannot verify jsonwebtoken#sign expiresInSeconds |
| 32 | `JWT-006` | [apps/api/src/common/\_\_tests\_\_/tenant.middleware.spec.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/__tests__/tenant.middleware.spec.ts#L34) | Cannot verify jsonwebtoken#sign expiresInSeconds |
| 33 | `JWT-007` | [apps/api/src/auth/\_\_tests\_\_/b2c-auth.guard.spec.ts:32](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/__tests__/b2c-auth.guard.spec.ts#L32) | Cannot verify jsonwebtoken#sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 34 | `JWT-007` | [apps/api/src/common/\_\_tests\_\_/tenant.middleware.spec.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/__tests__/tenant.middleware.spec.ts#L34) | Cannot verify jsonwebtoken#sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 35 | `JWT-008` | [apps/api/src/auth/\_\_tests\_\_/b2c-auth.guard.spec.ts:32](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/__tests__/b2c-auth.guard.spec.ts#L32) | Cannot verify jsonwebtoken#sign algorithm |
| 36 | `JWT-008` | [apps/api/src/common/\_\_tests\_\_/tenant.middleware.spec.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/__tests__/tenant.middleware.spec.ts#L34) | Cannot verify jsonwebtoken#sign algorithm |
| 37 | `JWT-009` | [apps/api/src/common/tenant.middleware.ts:35](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/tenant.middleware.ts#L35) | A condition decides whether jsonwebtoken#verify runs |
| 38 | `JWT-009` | [apps/api/src/trpc/trpc.controller.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/trpc/trpc.controller.ts#L34) | A condition decides whether jsonwebtoken#verify runs |
| 39 | `JWT-010` | [apps/api/src/common/tenant.middleware.ts:35](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/tenant.middleware.ts#L35) | A condition decides whether jsonwebtoken#verify runs |
| 40 | `JWT-010` | [apps/api/src/trpc/trpc.controller.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/trpc/trpc.controller.ts#L34) | A condition decides whether jsonwebtoken#verify runs |
| 41 | `JWT-011` | [apps/api/src/auth/\_\_tests\_\_/b2c-auth.guard.spec.ts:32](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/__tests__/b2c-auth.guard.spec.ts#L32) | Cannot verify jsonwebtoken#sign noTimestamp |
| 42 | `JWT-011` | [apps/api/src/common/\_\_tests\_\_/tenant.middleware.spec.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/__tests__/tenant.middleware.spec.ts#L34) | Cannot verify jsonwebtoken#sign noTimestamp |
| 43 | `JWT-012` | [apps/api/src/auth/\_\_tests\_\_/b2c-auth.guard.spec.ts:32](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/__tests__/b2c-auth.guard.spec.ts#L32) | Cannot verify jsonwebtoken#sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 44 | `JWT-012` | [apps/api/src/common/\_\_tests\_\_/tenant.middleware.spec.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/__tests__/tenant.middleware.spec.ts#L34) | Cannot verify jsonwebtoken#sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 45 | `JWT-013` | [apps/api/src/common/tenant.middleware.ts:35](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/tenant.middleware.ts#L35) | A condition decides whether jsonwebtoken#verify runs |
| 46 | `JWT-013` | [apps/api/src/trpc/trpc.controller.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/trpc/trpc.controller.ts#L34) | A condition decides whether jsonwebtoken#verify runs |
| 47 | `JWT-014` | [apps/api/src/common/tenant.middleware.ts:35](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/tenant.middleware.ts#L35) | A condition decides whether jsonwebtoken#verify runs |
| 48 | `JWT-014` | [apps/api/src/trpc/trpc.controller.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/trpc/trpc.controller.ts#L34) | A condition decides whether jsonwebtoken#verify runs |
| 49 | `JWT-015` | [apps/api/src/auth/\_\_tests\_\_/b2c-auth.guard.spec.ts:32](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/auth/__tests__/b2c-auth.guard.spec.ts#L32) | Cannot verify jsonwebtoken#sign header |
| 50 | `JWT-015` | [apps/api/src/common/\_\_tests\_\_/tenant.middleware.spec.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/__tests__/tenant.middleware.spec.ts#L34) | Cannot verify jsonwebtoken#sign header |
| 51 | `JWT-016` | [apps/api/src/common/tenant.middleware.ts:35](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/tenant.middleware.ts#L35) | A condition decides whether jsonwebtoken#verify runs |
| 52 | `JWT-016` | [apps/api/src/trpc/trpc.controller.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/trpc/trpc.controller.ts#L34) | A condition decides whether jsonwebtoken#verify runs |
| 53 | `JWT-017` | [apps/api/src/common/tenant.middleware.ts:35](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/common/tenant.middleware.ts#L35) | A condition decides whether jsonwebtoken#verify runs |
| 54 | `JWT-017` | [apps/api/src/trpc/trpc.controller.ts:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/api/src/trpc/trpc.controller.ts#L34) | A condition decides whether jsonwebtoken#verify runs |
| 55 | `NEXT-FETCH-001` | [apps/storefront/app/faq/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/app/faq/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-FETCH-001` | [apps/storefront/app/size-guide/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/app/size-guide/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-FETCH-001` | [apps/storefront/app/store-locator/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/app/store-locator/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-FETCH-001` | [apps/web/app/(dashboard)/wholesale/consignments/in/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/wholesale/consignments/in/page.tsx#L1) | Unresolved view entry |
| 59 | `NEXT-FETCH-001` | [apps/website/app/about/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/website/app/about/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-FETCH-001` | [apps/website/app/blog/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/website/app/blog/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-FETCH-001` | [apps/website/app/features/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/website/app/features/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-FETCH-001` | [apps/website/app/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/website/app/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-FETCH-001` | [apps/website/app/pricing/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/website/app/pricing/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-LINK-001` | [apps/storefront/app/account/layout.tsx:90](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/app/account/layout.tsx#L90) | Cannot verify next/link#default href, as |
| 65 | `NEXT-LINK-001` | [apps/storefront/app/account/page.tsx:97](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/app/account/page.tsx#L97) | Cannot verify next/link#default href, as |
| 66 | `NEXT-LINK-001` | [apps/storefront/app/page.tsx:320](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/app/page.tsx#L320) | Cannot verify next/link#default href, as |
| 67 | `NEXT-LINK-001` | [apps/storefront/components/Footer.tsx:164](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/components/Footer.tsx#L164) | Cannot verify next/link#default href, as |
| 68 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/cms/page.tsx:31](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/cms/page.tsx#L31) | Cannot verify next/link#default href, as |
| 69 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/compliance/aml/page.tsx:288](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/compliance/aml/page.tsx#L288) | Cannot verify next/link#default href, as |
| 70 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/compliance/page.tsx:121](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/compliance/page.tsx#L121) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/crm/page.tsx:38](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/crm/page.tsx#L38) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/dashboard/page.tsx:166](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/dashboard/page.tsx#L166) | Cannot verify next/link#default href, as |
| 73 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/ecommerce/page.tsx:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/ecommerce/page.tsx#L34) | Cannot verify next/link#default href, as |
| 74 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/export/page.tsx:34](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/export/page.tsx#L34) | Cannot verify next/link#default href, as |
| 75 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/finance/page.tsx:35](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/finance/page.tsx#L35) | Cannot verify next/link#default href, as |
| 76 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/finance/payroll/page.tsx:30](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/finance/payroll/page.tsx#L30) | Cannot verify next/link#default href, as |
| 77 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/finance/reports/page.tsx:29](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/finance/reports/page.tsx#L29) | Cannot verify next/link#default href, as |
| 78 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/layout.tsx:30](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/layout.tsx#L30) | Cannot verify next/link#default href, as |
| 79 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/manufacturing/page.tsx:37](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/manufacturing/page.tsx#L37) | Cannot verify next/link#default href, as |
| 80 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/reports/page.tsx:37](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/reports/page.tsx#L37) | Cannot verify next/link#default href, as |
| 81 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/retail/page.tsx:42](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/retail/page.tsx#L42) | Cannot verify next/link#default href, as |
| 82 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/settings/page.tsx:101](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/settings/page.tsx#L101) | Cannot verify next/link#default href, as |
| 83 | `NEXT-LINK-001` | [apps/web/app/(dashboard)/wholesale/page.tsx:49](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/wholesale/page.tsx#L49) | Cannot verify next/link#default href, as |
| 84 | `NEXT-LINK-001` | [apps/web/src/features/india/SchemeCard.tsx:44](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/src/features/india/SchemeCard.tsx#L44) | Cannot verify next/link#default href, as |
| 85 | `NEXT-RSC-001` | [apps/storefront/app/faq/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/app/faq/page.tsx#L1) | Unresolved nested view calls |
| 86 | `NEXT-RSC-001` | [apps/storefront/app/size-guide/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/app/size-guide/page.tsx#L1) | Unresolved nested view calls |
| 87 | `NEXT-RSC-001` | [apps/storefront/app/store-locator/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/app/store-locator/page.tsx#L1) | Unresolved nested view calls |
| 88 | `NEXT-RSC-001` | [apps/web/app/(dashboard)/wholesale/consignments/in/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/wholesale/consignments/in/page.tsx#L1) | Unresolved view entry |
| 89 | `NEXT-RSC-001` | [apps/website/app/about/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/website/app/about/page.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-RSC-001` | [apps/website/app/blog/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/website/app/blog/page.tsx#L1) | Unresolved nested view calls |
| 91 | `NEXT-RSC-001` | [apps/website/app/features/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/website/app/features/page.tsx#L1) | Unresolved nested view calls |
| 92 | `NEXT-RSC-001` | [apps/website/app/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/website/app/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXT-RSC-001` | [apps/website/app/pricing/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/website/app/pricing/page.tsx#L1) | Unresolved nested view calls |
| 94 | `NEXT-SCRIPT-001` | [apps/web/app/(dashboard)/wholesale/consignments/in/page.tsx:1](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/app/%28dashboard%29/wholesale/consignments/in/page.tsx#L1) | Unresolved view entry |
| 95 | `TLR-005` | [apps/storefront/\_\_tests\_\_/interactions/test-utils.tsx:120](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/__tests__/interactions/test-utils.tsx#L120) | Cannot verify @testing-library/react#render onUncaughtError |
| 96 | `TLR-005` | [apps/storefront/components/\_\_tests\_\_/test-utils.tsx:10](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/components/__tests__/test-utils.tsx#L10) | Cannot verify @testing-library/react#render onUncaughtError |
| 97 | `TLR-007` | [apps/storefront/\_\_tests\_\_/interactions/test-utils.tsx:120](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/__tests__/interactions/test-utils.tsx#L120) | Cannot verify @testing-library/react#render legacyRoot |
| 98 | `TLR-007` | [apps/storefront/components/\_\_tests\_\_/test-utils.tsx:10](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/components/__tests__/test-utils.tsx#L10) | Cannot verify @testing-library/react#render legacyRoot |
| 99 | `TLR-014` | [apps/storefront/\_\_tests\_\_/interactions/test-utils.tsx:120](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/__tests__/interactions/test-utils.tsx#L120) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 100 | `TLR-014` | [apps/storefront/components/\_\_tests\_\_/test-utils.tsx:10](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/components/__tests__/test-utils.tsx#L10) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 101 | `TLUE-011` | [apps/storefront/components/\_\_tests\_\_/ProductGallery.test.tsx:30](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/components/__tests__/ProductGallery.test.tsx#L30) | A condition decides whether @testing-library/user-event#default.setup runs |
| 102 | `TLUE-030` | [apps/storefront/components/\_\_tests\_\_/ProductGallery.test.tsx:30](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/storefront/components/__tests__/ProductGallery.test.tsx#L30) | A condition decides whether @testing-library/user-event#default.setup runs |
| 103 | `TQ-QUERY-002` | [apps/web/src/lib/trpc.tsx:77](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/src/lib/trpc.tsx#L77) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 104 | `TQ-QUERY-002` | [apps/web/src/providers/providers.tsx:23](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/web/src/providers/providers.tsx#L23) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 105 | `TQ-QUERY-006` | [apps/mobile/src/hooks/useApi.ts:27](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/mobile/src/hooks/useApi.ts#L27) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 106 | `TQ-QUERY-012` | [apps/mobile/src/hooks/useApi.ts:27](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/mobile/src/hooks/useApi.ts#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 107 | `TQ-QUERY-014` | [apps/mobile/src/hooks/useApi.ts:27](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/mobile/src/hooks/useApi.ts#L27) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 108 | `TQ-QUERY-015` | [apps/mobile/src/hooks/useApi.ts:27](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/mobile/src/hooks/useApi.ts#L27) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 109 | `TQ-QUERY-015` | [apps/mobile/src/hooks/useApi.ts:64](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/mobile/src/hooks/useApi.ts#L64) | Cannot verify @tanstack/react-query#useMutation useErrorBoundary |
| 110 | `TQ-QUERY-016` | [apps/mobile/src/hooks/useApi.ts:27](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/mobile/src/hooks/useApi.ts#L27) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 111 | `TQ-QUERY-017` | [apps/mobile/src/hooks/useApi.ts:27](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/mobile/src/hooks/useApi.ts#L27) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 112 | `TQ-QUERY-019` | [apps/mobile/src/hooks/useApi.ts:27](https://github.com/Globussoft-Technologies/caratflow/blob/267398979ae3d93848cd4698f738ed9e6cd98a0b/apps/mobile/src/hooks/useApi.ts#L27) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 5,014 |
| `next` | 15.5.14 | 0 | 1,323 | 40 | 2,590 |
| `@testing-library/react` | 16.3.2 | 0 | 2,001 | 6 | 663 |
| `@nestjs/core` | 11.1.18 | 0 | 0 | 0 | 1,982 |
| `supertest` | 7.2.2 | 0 | 744 | 0 | 0 |
| `vitest` | 2.1.9 | 0 | 0 | 0 | 540 |
| `@testing-library/user-event` | 14.6.1 | 0 | 484 | 2 | 0 |
| `react` | 18.3.1, 19.2.4 | 0 | 244 | 0 | 47 |
| `jsonwebtoken` | 9.0.3 | 0 | 106 | 41 | 29 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 28 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 24 |
| `@tanstack/react-query` | 5.96.2 | 0 | 9 | 10 | 0 |
| `bullmq` | 5.73.0 | 0 | 0 | 0 | 19 |
| `@aws-sdk/client-s3` | 3.1030.0 | 0 | 1 | 10 | 1 |
| `zustand` | 5.0.12 | 0 | 10 | 0 | 0 |
| `@trpc/server` | 11.16.0 | 0 | 6 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 5 |
| `date-fns` | 4.1.0 | 0 | 0 | 3 | 0 |
| `jose` | 5.10.0 | 0 | 0 | 0 | 3 |
| `@nestjs/websockets` | 11.1.19 | 0 | 0 | 0 | 2 |
| `@nestjs/cli` | 11.0.17 | 0 | 0 | 0 | 1 |
| `@nestjs/swagger` | 8.1.1 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 11.1.18 | 0 | 0 | 0 | 1 |
| `ioredis` | 5.10.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 0 | 0 |
| `stripe` | 17.7.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19, 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4,928** | **112** | **10,950** |

<details>
<summary>Results by rule (158 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 5 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 3 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 4 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 2 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 2 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 2 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 2 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 3 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 0 | 1 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 15 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 11 | 4 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 7 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 1 | 6 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 13 | 2 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 13 | 2 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 12 | 2 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 5 | 2 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 2 | 5 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 12 | 2 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 12 | 2 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 2 | 5 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 2 | 5 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 12 | 2 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 2 | 5 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 2 | 5 |
| [`NEST-CIRC-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CIRC-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L226-L235) | 0 | 0 | 0 | 1 |
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CTRL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/router/router-explorer.ts#L129-L139) | 0 | 0 | 0 | 23 |
| [`NEST-DI-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L650-L680) | 0 | 0 | 0 | 2 |
| [`NEST-DI-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L892-L955) | 0 | 0 | 0 | 572 |
| [`NEST-DI-009`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/injector.ts#L901-L910) | 0 | 0 | 0 | 572 |
| [`NEST-GLOBAL-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/helpers/assert-enhancer.ts#L9-L31) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L809-L822) | 0 | 0 | 0 | 1 |
| [`NEST-GLOBAL-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L767-L797) | 0 | 0 | 0 | 1 |
| [`NEST-GUARD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/decorators/core/use-guards.decorator.ts#L35-L54) | 0 | 0 | 0 | 7 |
| [`NEST-INT-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L100-L109) | 0 | 0 | 0 | 1 |
| [`NEST-MOD-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L225-L235) | 0 | 0 | 0 | 72 |
| [`NEST-MOD-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L236-L242) | 0 | 0 | 0 | 72 |
| [`NEST-MOD-003`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L243-L245) | 0 | 0 | 0 | 72 |
| [`NEST-MOD-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L177-L182) | 0 | 0 | 0 | 72 |
| [`NEST-MOD-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L183-L190) | 0 | 0 | 0 | 72 |
| [`NEST-MOD-006`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L287-L298) | 0 | 0 | 0 | 222 |
| [`NEST-MOD-007`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L312-L320) | 0 | 0 | 0 | 23 |
| [`NEST-MOD-008`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/scanner.ts#L342-L354) | 0 | 0 | 0 | 187 |
| [`NEST-MW-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/middleware/utils.ts#L283-L293) | 0 | 0 | 0 | 1 |
| [`NEST-OAS-006`](https://github.com/nestjs/swagger/blob/dba43d67cfebd36b782d32bccf0101a87224165c/lib/swagger-module.ts#L378-L398) | 0 | 0 | 0 | 1 |
| [`NEST-PIPE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/application-config.ts#L69-L78) | 0 | 0 | 0 | 1 |
| [`NEST-PRV-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/injector/module.ts#L310-L351) | 0 | 0 | 0 | 3 |
| [`NEST-REFLECTOR-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/services/reflector.service.ts#L264-L275) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 1 |
| [`NEST-VALIDATE-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/common/pipes/validation.pipe.ts) | 0 | 0 | 0 | 2 |
| [`NEST-WS-004`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L32) | 0 | 0 | 0 | 1 |
| [`NEST-WS-005`](https://github.com/nestjs/nest/blob/v12.7.2/packages/websockets/decorators/socket-gateway.decorator.ts#L24-L38) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 803 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 234 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 3 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 803 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 434 | 0 | 44 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 3 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 3 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 1 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 3 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 13 | 9 | 217 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 10 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 191 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 3 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 163 | 21 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 6 | 0 | 4 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 1 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 239 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 3 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 31 | 9 | 217 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 239 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 6 | 1 | 229 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 3 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 2 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 4 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 4 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 4 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 4 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 4 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 4 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 4 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 28 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 70 | 0 | 8 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 14 | 0 | 4 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 129 | 0 | 35 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 181 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 382 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 181 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 661 | 0 | 2 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 661 | 2 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 2 | 661 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 18 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 661 | 2 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 105 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 64 | 1 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 20 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 5 | 0 | 0 |
| [`TLUE-016`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L34-L55) | 0 | 2 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 4 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 8 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 20 | 0 | 0 |
| [`TLUE-025`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/selectOptions.ts#L28-L37) | 0 | 2 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 79 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 79 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 20 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 73 | 1 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 1 | 0 | 0 |
| [`TLUE-032`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/upload.ts#L10-L18) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 1 | 0 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 1 | 0 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 0 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 4 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 4 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 21 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 304 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 205 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 10 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 58 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1,176 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 94 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 225 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 3,459 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 5 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 11.0.17 (rules cover 12.x), `@nestjs/core` 11.1.18 (rules cover 12.x), `@nestjs/swagger` 8.1.1 (rules cover 12.x), `@nestjs/testing` 11.1.18 (rules cover 12.x), `@nestjs/websockets` 11.1.19 (rules cover 12.x), `@prisma/client` 6.19.3 (rules cover 7.x), `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `bullmq` 5.73.0 (rules cover 6.x), `ioredis` 5.10.1 (rules cover 6.x), `jose` 5.10.0 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `stripe` 17.7.0 (rules cover 23.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vitest` 2.1.9 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `rxjs`, `socket.io`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/throttler`, `helmet`, so their rules did not run.
- **No rule pack.** 79 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@babel/core`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/platform-socket.io`, `@nestjs/schematics`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip`, `@react-native-async-storage/async-storage`, `@react-native-community/netinfo`, `@react-navigation/bottom-tabs`, `@react-navigation/native`, `@swc/cli`, `@swc/core`, `@tailwindcss/postcss`, `@testing-library/jest-dom`, `@trpc/client`, `@trpc/react-query`, `@types/bcryptjs`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@types/uuid`, `@vitest/coverage-v8`, `autoprefixer`, `bcryptjs`, `class-transformer`, `class-validator`, `class-variance-authority`, `clsx`, `cmdk`, `eslint`, `expo`, `expo-camera`, `expo-constants`, `expo-device`, `expo-linking`, `expo-local-authentication`, `expo-notifications`, `expo-router`, `expo-secure-store`, `expo-splash-screen`, `expo-status-bar`, `jsdom`, `lucide-react`, `nativewind`, `otplib`, `postcss`, `prettier`, `prisma`, `puppeteer`, `qrcode`, `razorpay`, `react-day-picker`, `react-native`, `react-native-css-interop`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `recharts`, `reflect-metadata`, `rimraf`, `socket.io-client`, `tailwind-merge`, `tsx`, `turbo`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Globussoft-Technologies/caratflow.git
cd caratflow
git checkout 267398979ae3d93848cd4698f738ed9e6cd98a0b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
