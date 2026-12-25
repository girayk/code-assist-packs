# albertshiney/higgsfieldclone

The scan reported no problems. 70 of the 1,887 checks stayed open.

| | |
|---|---|
| Project | [albertshiney/higgsfieldclone](https://github.com/albertshiney/higgsfieldclone) |
| Commit | [`133f556`](https://github.com/albertshiney/higgsfieldclone/tree/133f556928c408574fd2ad89c669d187f57a12ff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 241 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,887 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 473 | The code follows the rule |
| Open | 70 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,344 | The rule does not concern this place or the installed version |
| **Total** | **1,887** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [albertshiney__higgsfieldclone.csv](albertshiney__higgsfieldclone.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 31 | It comes from other components or from a condition. |
| An export or result cannot be read | 17 | Another function builds it. |
| The call cannot be followed | 12 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **70** | |

<details>
<summary>All 70 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [lib/storage/index.ts:133](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/lib/storage/index.ts#L133) | Cannot verify @aws-sdk/client-s3#DeleteObjectsCommand Bucket |
| 2 | `AWS-S3-007` | [lib/storage/index.ts:68](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/lib/storage/index.ts#L68) | Cannot verify @aws-sdk/client-s3#S3Client s3ForcePathStyle, s3BucketEndpoint, s3UseArnRegion, maxRetries, signatureVersion, httpOptions, computeChecksums, sslEn |
| 3 | `AWS-S3-008` | [lib/storage/index.ts:68](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/lib/storage/index.ts#L68) | Cannot verify @aws-sdk/client-s3#S3Client maxAttempts, retryMode |
| 4 | `NEXT-FETCH-001` | [app/(app)/account/billing/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28app%29/account/billing/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [app/(app)/account/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28app%29/account/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [app/(app)/admin/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28app%29/admin/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [app/(site)/effects/\[slug\]/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/effects/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [app/(site)/g/\[id\]/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/g/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [app/(site)/legal/\[doc\]/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/legal/%5Bdoc%5D/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [app/(site)/login/error/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/login/error/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [app/(site)/login/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/login/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [app/(site)/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [app/(site)/pricing/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/pricing/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [app/(studio)/audio/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28studio%29/audio/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [app/(studio)/image/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28studio%29/image/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [app/(studio)/projects/\[id\]/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28studio%29/projects/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [app/(studio)/video/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28studio%29/video/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/layout.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry GET |
| 20 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry POST |
| 21 | `NEXT-HANDLER-001` | [app/api/community/route.ts:13](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/community/route.ts#L13) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [app/api/cron/reconcile/route.ts:19](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/cron/reconcile/route.ts#L19) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [app/api/cron/reconcile/route.ts:19](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/cron/reconcile/route.ts#L19) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [app/api/generations/route.ts:6](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/generations/route.ts#L6) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [app/api/generations/status/route.ts:10](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/generations/status/route.ts#L10) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [app/api/me/route.ts:6](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/me/route.ts#L6) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [app/api/media/\[...key\]/route.ts:26](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/media/%5B...key%5D/route.ts#L26) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [app/api/test/mailbox/route.ts:26](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/test/mailbox/route.ts#L26) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [app/api/upload/route.ts:9](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/upload/route.ts#L9) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [app/api/uploads/route.ts:6](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/uploads/route.ts#L6) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [app/api/webhooks/higgsfield/route.ts:23](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/webhooks/higgsfield/route.ts#L23) | Unresolved result flow for POST |
| 32 | `NEXT-HANDLER-001` | [app/api/webhooks/stripe/route.ts:9](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/webhooks/stripe/route.ts#L9) | Unresolved result flow for POST |
| 33 | `NEXT-HEADER-001` | [next.config.ts:79](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/next.config.ts#L79) | Unresolved collection headers |
| 34 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry GET |
| 35 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:3](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/auth/%5B...nextauth%5D/route.ts#L3) | Unresolved entry POST |
| 36 | `NEXT-ISR-001` | [app/api/community/route.ts:13](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/community/route.ts#L13) | Unresolved invocation target |
| 37 | `NEXT-ISR-001` | [app/api/cron/reconcile/route.ts:19](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/cron/reconcile/route.ts#L19) | Unsupported invocation expression |
| 38 | `NEXT-ISR-001` | [app/api/cron/reconcile/route.ts:24](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/cron/reconcile/route.ts#L24) | Unsupported invocation expression |
| 39 | `NEXT-ISR-001` | [app/api/generations/route.ts:6](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/generations/route.ts#L6) | Unsupported invocation path |
| 40 | `NEXT-ISR-001` | [app/api/generations/status/route.ts:10](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/generations/status/route.ts#L10) | Unsupported invocation path |
| 41 | `NEXT-ISR-001` | [app/api/me/route.ts:6](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/me/route.ts#L6) | Unsupported invocation path |
| 42 | `NEXT-ISR-001` | [app/api/media/\[...key\]/route.ts:26](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/media/%5B...key%5D/route.ts#L26) | Unsupported invocation path |
| 43 | `NEXT-ISR-001` | [app/api/test/mailbox/route.ts:26](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/test/mailbox/route.ts#L26) | Unresolved invocation target |
| 44 | `NEXT-ISR-001` | [app/api/upload/route.ts:9](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/upload/route.ts#L9) | Unsupported invocation path |
| 45 | `NEXT-ISR-001` | [app/api/uploads/route.ts:6](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/uploads/route.ts#L6) | Unsupported invocation path |
| 46 | `NEXT-ISR-001` | [app/api/webhooks/higgsfield/route.ts:23](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/webhooks/higgsfield/route.ts#L23) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [app/api/webhooks/stripe/route.ts:9](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/api/webhooks/stripe/route.ts#L9) | Unsupported invocation expression |
| 48 | `NEXT-LINK-001` | [components/marketing/section-header.tsx:53](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/components/marketing/section-header.tsx#L53) | Cannot verify next/link#default href, as |
| 49 | `NEXT-LINK-001` | [components/site/footer.tsx:72](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/components/site/footer.tsx#L72) | Cannot verify next/link#default href, as |
| 50 | `NEXT-LINK-001` | [components/site/promo-bar.tsx:19](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/components/site/promo-bar.tsx#L19) | Cannot verify next/link#default href, as |
| 51 | `NEXT-LINK-001` | [components/site/top-nav.tsx:58](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/components/site/top-nav.tsx#L58) | Cannot verify next/link#default href, as |
| 52 | `NEXT-LINK-001` | [components/site/top-nav.tsx:225](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/components/site/top-nav.tsx#L225) | Cannot verify next/link#default href, as |
| 53 | `NEXT-RENDER-001` | [app/(site)/legal/\[doc\]/page.tsx:195](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/legal/%5Bdoc%5D/page.tsx#L195) | Unresolved return for generateStaticParams |
| 54 | `NEXT-RSC-001` | [app/(app)/account/billing/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28app%29/account/billing/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-RSC-001` | [app/(app)/account/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28app%29/account/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-RSC-001` | [app/(app)/admin/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28app%29/admin/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-RSC-001` | [app/(site)/effects/\[slug\]/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/effects/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [app/(site)/g/\[id\]/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/g/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-RSC-001` | [app/(site)/legal/\[doc\]/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/legal/%5Bdoc%5D/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-RSC-001` | [app/(site)/login/error/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/login/error/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-RSC-001` | [app/(site)/login/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/login/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-RSC-001` | [app/(site)/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-RSC-001` | [app/(site)/pricing/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/pricing/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [app/(studio)/audio/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28studio%29/audio/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [app/(studio)/image/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28studio%29/image/page.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-RSC-001` | [app/(studio)/projects/\[id\]/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28studio%29/projects/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-RSC-001` | [app/(studio)/video/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28studio%29/video/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/layout.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-SCRIPT-001` | [app/(site)/login/page.tsx:1](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/app/%28site%29/login/page.tsx#L1) | Unsupported view flow |
| 70 | `RESEND-004` | [lib/email/send.ts:47](https://github.com/albertshiney/higgsfieldclone/blob/133f556928c408574fd2ad89c669d187f57a12ff/lib/email/send.ts#L47) | A condition decides whether resend#Resend runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.4 | 0 | 269 | 66 | 1,338 |
| `react` | 19.2.8 | 0 | 120 | 0 | 0 |
| `zod` | 4.6.5 | 0 | 67 | 0 | 0 |
| `vitest` | 5.0.2 | 0 | 9 | 0 | 0 |
| `zustand` | 5.0.15 | 0 | 8 | 0 | 0 |
| `stripe` | 22.6.2 | 0 | 0 | 0 | 5 |
| `@aws-sdk/client-s3` | 3.1141.0 | 0 | 0 | 3 | 0 |
| `next-auth` | 5.0.0-beta.32 | 0 | 0 | 0 | 1 |
| `resend` | 6.30.0 | 0 | 0 | 1 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **473** | **70** | **1,344** |

<details>
<summary>Results by rule (59 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 1 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 0 | 1 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 25 | 0 | 596 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 30 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 621 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 44 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 7 | 15 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 14 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 14 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 1 | 0 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 14 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 53 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 22 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 112 | 15 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 14 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 34 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 20 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 22 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 19 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 70 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 6 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 3 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 13 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 12 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 37 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `next-auth` 5.0.0-beta.32 (rules cover 4.x), `stripe` 22.6.2 (rules cover 23.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/mongodb-adapter`, `@aws-sdk/lib-storage`, `@base-ui/react`, `@playwright/test`, `@react-email/components`, `@react-email/render`, `@tailwindcss/postcss`, `@tanstack/react-virtual`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `cn`, `eslint`, `eslint-config-next`, `lucide-react`, `mongodb`, `mongodb-memory-server`, `prettier`, `prettier-plugin-tailwindcss`, `server-only`, `shadcn`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/albertshiney/higgsfieldclone.git
cd higgsfieldclone
git checkout 133f556928c408574fd2ad89c669d187f57a12ff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
