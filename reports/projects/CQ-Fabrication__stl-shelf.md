# CQ-Fabrication/stl-shelf

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [CQ-Fabrication/stl-shelf](https://github.com/CQ-Fabrication/stl-shelf) |
| Commit | [`288b6ee`](https://github.com/CQ-Fabrication/stl-shelf/tree/288b6ee1e67340fc05beef57a9d7818888615179) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 448 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,232 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,068 | The code follows the rule |
| Open | 65 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 98 | The rule does not concern this place or the installed version |
| **Total** | **1,232** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CQ-Fabrication__stl-shelf.csv](CQ-Fabrication__stl-shelf.csv).

## Findings

### 1. Warning: `DRIZZLE-008`, 1 place

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.1 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 65 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **65** | |

<details>
<summary>All 65 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [src/server/services/storage.ts:56](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L56) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 2 | `AWS-S3-004` | [src/server/services/storage.ts:97](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L97) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [src/server/services/storage.ts:144](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L144) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [src/server/services/storage.ts:177](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L177) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 5 | `AWS-S3-004` | [src/server/services/storage.ts:212](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L212) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-004` | [src/server/services/storage.ts:262](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L262) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 7 | `AWS-S3-004` | [src/server/services/storage.ts:296](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L296) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 8 | `AWS-S3-004` | [src/server/services/storage.ts:318](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L318) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 9 | `AWS-S3-004` | [src/server/services/storage.ts:352](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L352) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 10 | `AWS-S3-004` | [src/server/services/storage.ts:379](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L379) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 11 | `AWS-S3-004` | [src/server/services/storage.ts:431](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L431) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 12 | `AWS-S3-004` | [src/server/services/storage.ts:513](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L513) | Cannot verify @aws-sdk/client-s3#ListObjectsV2Command Bucket |
| 13 | `AWS-S3-005` | [src/server/services/storage.ts:97](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L97) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 14 | `AWS-S3-005` | [src/server/services/storage.ts:144](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L144) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 15 | `AWS-S3-005` | [src/server/services/storage.ts:177](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L177) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 16 | `AWS-S3-005` | [src/server/services/storage.ts:212](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L212) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 17 | `AWS-S3-005` | [src/server/services/storage.ts:262](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L262) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 18 | `AWS-S3-005` | [src/server/services/storage.ts:296](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L296) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 19 | `AWS-S3-005` | [src/server/services/storage.ts:318](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L318) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 20 | `AWS-S3-005` | [src/server/services/storage.ts:352](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/storage.ts#L352) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 21 | `BETTER-AUTH-004` | [src/lib/auth.ts:107](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/lib/auth.ts#L107) | Cannot verify better-auth#betterAuth secret |
| 22 | `DRIZZLE-008` | [src/lib/billing/order-ledger.test.ts:82](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/lib/billing/order-ledger.test.ts#L82) | Unresolved argument of drizzle-orm#sql.raw |
| 23 | `DRIZZLE-008` | [src/server/services/tags/tag.service.test.ts:207](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/tags/tag.service.test.ts#L207) | Unresolved argument of drizzle-orm#sql.raw |
| 24 | `RESEND-004` | [src/lib/auth.ts:58](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/lib/auth.ts#L58) | Unresolved argument of resend#Resend |
| 25 | `RESEND-004` | [src/lib/billing/webhook-handlers.ts:308](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/lib/billing/webhook-handlers.ts#L308) | Unresolved argument of resend#Resend |
| 26 | `RESEND-004` | [src/server/services/account-deletion-email.service.ts:12](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/account-deletion-email.service.ts#L12) | Unresolved argument of resend#Resend |
| 27 | `RESEND-004` | [src/server/services/billing/egress.service.ts:31](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/billing/egress.service.ts#L31) | Unresolved argument of resend#Resend |
| 28 | `RESEND-004` | [src/server/services/marketing/resend-segments.ts:124](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/marketing/resend-segments.ts#L124) | Unresolved argument of resend#Resend |
| 29 | `RESEND-004` | [src/server/services/marketing/resend-segments.ts:166](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/marketing/resend-segments.ts#L166) | Unresolved argument of resend#Resend |
| 30 | `RESEND-007` | [src/server/services/marketing/resend-segments.ts:53](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/marketing/resend-segments.ts#L53) | Cannot verify resend#Resend id, email |
| 31 | `RESEND-008` | [src/server/services/marketing/resend-segments.ts:80](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/marketing/resend-segments.ts#L80) | Cannot verify resend#Resend id, email |
| 32 | `RESEND-010` | [src/server/services/marketing/resend-segments.ts:36](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/server/services/marketing/resend-segments.ts#L36) | Cannot verify resend#Resend segments, topics |
| 33 | `TQ-FORM-016` | [src/components/models/model-upload.tsx:147](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/components/models/model-upload.tsx#L147) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 34 | `TQ-FORM-016` | [src/components/models/model-upload.tsx:202](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/components/models/model-upload.tsx#L202) | Cannot verify @tanstack/react-form#useForm dontUpdateMeta, dontValidate, dontRunListeners |
| 35 | `TQ-QUERY-006` | [src/hooks/use-all-tags.ts:11](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-all-tags.ts#L11) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 36 | `TQ-QUERY-006` | [src/hooks/use-all-tags.ts:24](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-all-tags.ts#L24) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 37 | `TQ-QUERY-006` | [src/hooks/use-org-activity.ts:17](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-org-activity.ts#L17) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 38 | `TQ-QUERY-006` | [src/hooks/use-org-tags.ts:31](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-org-tags.ts#L31) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 39 | `TQ-QUERY-012` | [src/components/model-detail/model-files-panel.tsx:35](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/components/model-detail/model-files-panel.tsx#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [src/components/model-detail/model-preview-card.tsx:38](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/components/model-detail/model-preview-card.tsx#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [src/components/models/upload-modal/upload-modal.tsx:76](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/components/models/upload-modal/upload-modal.tsx#L76) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [src/components/organization/invitations-table.tsx:62](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/components/organization/invitations-table.tsx#L62) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [src/components/organization/invitations-table.tsx:75](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/components/organization/invitations-table.tsx#L75) | Cannot verify @tanstack/react-query#useQuery enabled |
| 44 | `TQ-QUERY-012` | [src/components/organization/members-table.tsx:62](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/components/organization/members-table.tsx#L62) | Cannot verify @tanstack/react-query#useQuery enabled |
| 45 | `TQ-QUERY-012` | [src/hooks/use-all-tags.ts:24](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-all-tags.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 46 | `TQ-QUERY-012` | [src/hooks/use-grace-period.ts:16](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-grace-period.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 47 | `TQ-QUERY-012` | [src/hooks/use-model-files.ts:44](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-model-files.ts#L44) | Cannot verify @tanstack/react-query#useQuery enabled |
| 48 | `TQ-QUERY-012` | [src/hooks/use-organizations.ts:14](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-organizations.ts#L14) | Cannot verify @tanstack/react-query#useQuery enabled |
| 49 | `TQ-QUERY-012` | [src/hooks/use-organizations.ts:33](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-organizations.ts#L33) | Cannot verify @tanstack/react-query#useQuery enabled |
| 50 | `TQ-QUERY-012` | [src/hooks/use-permissions.ts:29](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-permissions.ts#L29) | Cannot verify @tanstack/react-query#useQuery enabled |
| 51 | `TQ-QUERY-012` | [src/hooks/use-subscription.ts:8](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-subscription.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 52 | `TQ-QUERY-012` | [src/hooks/use-upload-limits.ts:32](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-upload-limits.ts#L32) | Cannot verify @tanstack/react-query#useQuery enabled |
| 53 | `TQ-QUERY-012` | [src/hooks/use-usage-stats.ts:8](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-usage-stats.ts#L8) | Cannot verify @tanstack/react-query#useQuery enabled |
| 54 | `TQ-QUERY-014` | [src/hooks/use-all-tags.ts:24](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-all-tags.ts#L24) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 55 | `TQ-QUERY-015` | [src/hooks/use-all-tags.ts:24](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-all-tags.ts#L24) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 56 | `TQ-QUERY-016` | [src/hooks/use-all-tags.ts:24](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-all-tags.ts#L24) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 57 | `TQ-QUERY-017` | [src/hooks/use-all-tags.ts:24](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-all-tags.ts#L24) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 58 | `TQ-QUERY-019` | [src/hooks/use-all-tags.ts:24](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/hooks/use-all-tags.ts#L24) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 59 | `TQ-ROUTER-004` | [src/router.tsx:16](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/router.tsx#L16) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 60 | `TQ-ROUTER-008` | [src/routes/\_\_root.tsx:266](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/routes/__root.tsx#L266) | Unresolved argument of @tanstack/react-router#redirect |
| 61 | `TQ-ROUTER-008` | [src/routes/\_\_root.tsx:271](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/routes/__root.tsx#L271) | Unresolved argument of @tanstack/react-router#redirect |
| 62 | `TQ-ROUTER-008` | [src/routes/\_\_root.tsx:275](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/routes/__root.tsx#L275) | Unresolved argument of @tanstack/react-router#redirect |
| 63 | `TQ-ROUTER-009` | [src/routes/organization/members.tsx:16](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/routes/organization/members.tsx#L16) | Unresolved argument of @tanstack/react-router#notFound |
| 64 | `TQ-ROUTER-009` | [src/routes/organization/settings.tsx:26](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/routes/organization/settings.tsx#L26) | Unresolved argument of @tanstack/react-router#notFound |
| 65 | `TQ-ROUTER-017` | [src/components/pricing/pricing-card.tsx:85](https://github.com/CQ-Fabrication/stl-shelf/blob/288b6ee1e67340fc05beef57a9d7818888615179/src/components/pricing/pricing-card.tsx#L85) | Cannot verify @tanstack/react-router#Link preload |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.90.19 | 0 | 436 | 24 | 0 |
| `zod` | 4.3.5 | 0 | 226 | 0 | 0 |
| `react` | 19.2.3 | 0 | 194 | 0 | 0 |
| `@tanstack/react-router` | 1.153.2 | 0 | 101 | 7 | 0 |
| `vitest` | 4.0.17 | 0 | 0 | 0 | 77 |
| `@tanstack/react-form` | 1.27.7 | 0 | 51 | 2 | 0 |
| `drizzle-orm` | 0.45.1 | 1 | 49 | 2 | 0 |
| `@aws-sdk/client-s3` | 3.971.0 | 0 | 1 | 20 | 11 |
| `@testing-library/react` | 16.3.2 | 0 | 9 | 0 | 3 |
| `resend` | 6.8.0 | 0 | 0 | 9 | 0 |
| `@vitejs/plugin-react` | 5.1.2 | 0 | 0 | 0 | 6 |
| `better-auth` | 1.7.31 | 0 | 1 | 1 | 1 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **1,068** | **65** | **98** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 12 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 8 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 0 | 0 | 10 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 31 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 18 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 1 | 0 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 57 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 19 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 110 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 6 | 0 |
| [`RESEND-007`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L133-L167) | 0 | 0 | 1 | 0 |
| [`RESEND-008`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L169-L210) | 0 | 0 | 1 | 0 |
| [`RESEND-010`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L61-L92) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 3 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 18 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 18 | 0 | 0 |
| [`TQ-FORM-016`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/types.ts#L162-L175) | 0 | 15 | 2 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 71 | 0 | 0 |
| [`TQ-QUERY-003`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/useSuspenseQuery.ts#L73-L95) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 48 | 4 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 32 | 15 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 51 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 72 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 51 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 51 | 1 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 49 | 1 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-008`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/redirectFunction.md#L8-L18) | 0 | 4 | 3 | 0 |
| [`TQ-ROUTER-009`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/notFoundFunction.md#L8-L18) | 0 | 0 | 2 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 93 | 1 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-020`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/react-router/src/useParams.tsx#L97-L101) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 29 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 6 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 39 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 2 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 60 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 12 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 8 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 143 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 5.1.2 (rules cover 6.x), `vite` 7.3.1 (rules cover 8.x), `vitest` 4.0.17 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 71 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@electric-sql/pglite`, `@logtail/node`, `@openpanel/sdk`, `@openpanel/web`, `@polar-sh/better-auth`, `@polar-sh/sdk`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@react-email/components`, `@react-three/drei`, `@react-three/fiber`, `@sentry/bun`, `@sentry/react`, `@t3-oss/env-core`, `@tailwindcss/vite`, `@tanstack/devtools-vite`, `@tanstack/react-query-devtools`, `@tanstack/react-router-devtools`, `@tanstack/react-router-ssr-query`, `@tanstack/react-start`, `@tanstack/react-store`, `@tanstack/router-plugin`, `@tanstack/zod-adapter`, `@testing-library/dom`, `@types/archiver`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@typescript/native-preview`, `archiver`, `class-variance-authority`, `clsx`, `cmdk`, `drizzle-kit`, `fastest-levenshtein`, `framer-motion`, `husky`, `jsdom`, `jszip`, `lint-staged`, `lucide-react`, `next-themes`, `oxfmt`, `oxlint`, `postgres`, `react-dropzone`, `react-image-crop`, `react-intersection-observer`, `react-markdown`, `sonner`, `tailwind-merge`, `three`, `three-stdlib`, `tw-animate-css`, `typescript`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CQ-Fabrication/stl-shelf.git
cd stl-shelf
git checkout 288b6ee1e67340fc05beef57a9d7818888615179
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
