# SatvikPraveen/Nextjs-Ecommerce

The scan reported no problems. 52 of the 1,360 checks stayed open.

| | |
|---|---|
| Project | [SatvikPraveen/Nextjs-Ecommerce](https://github.com/SatvikPraveen/Nextjs-Ecommerce), "Demo e-commerce platform built with Next.js 15, TypeScript, and Prisma. Features admin dashboard, Stripe payments, newsletter subscriptions, custom 404, Docker deployment, and comprehensive testing. E" |
| Commit | [`5784eff`](https://github.com/SatvikPraveen/Nextjs-Ecommerce/tree/5784eff28b60280ad6e711efe306e38eb8ded277) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 102 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,360 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 483 | The code follows the rule |
| Open | 52 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 825 | The rule does not concern this place or the installed version |
| **Total** | **1,360** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SatvikPraveen__Nextjs-Ecommerce.csv](SatvikPraveen__Nextjs-Ecommerce.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 16 | It comes from other components or from a condition. |
| An export or result cannot be read | 10 | Another function builds it. |
| The call cannot be followed | 6 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **52** | |

<details>
<summary>All 52 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [lib/uploader.ts:103](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/lib/uploader.ts#L103) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [lib/uploader.ts:122](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/lib/uploader.ts#L122) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 3 | `AWS-S3-004` | [lib/uploader.ts:195](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/lib/uploader.ts#L195) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-005` | [lib/uploader.ts:103](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/lib/uploader.ts#L103) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 5 | `AWS-S3-005` | [lib/uploader.ts:122](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/lib/uploader.ts#L122) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 6 | `AWS-S3-005` | [lib/uploader.ts:195](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/lib/uploader.ts#L195) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 7 | `DATEFNS-008` | [components/ui/date-range-picker.tsx:34](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/components/ui/date-range-picker.tsx#L34) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [components/ui/date-range-picker.tsx:52](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/components/ui/date-range-picker.tsx#L52) | A condition decides whether date-fns#format runs |
| 9 | `NEXT-FETCH-001` | [app/(account)/orders/\[id\]/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28account%29/orders/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [app/(account)/orders/\[id\]/success/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28account%29/orders/%5Bid%5D/success/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [app/(account)/orders/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28account%29/orders/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [app/(store)/checkout/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28store%29/checkout/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [app/(store)/products/\[slug\]/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28store%29/products/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [app/admin/orders/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/admin/orders/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [app/auth/signin/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/auth/signin/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [app/auth/signup/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/auth/signup/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:7](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/auth/%5B...nextauth%5D/route.ts#L7) | Unresolved entry GET |
| 18 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:7](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/auth/%5B...nextauth%5D/route.ts#L7) | Unresolved entry POST |
| 19 | `NEXT-HANDLER-001` | [app/api/auth/register/route.ts:7](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/auth/register/route.ts#L7) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/newsletter/route.ts:9](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/newsletter/route.ts#L9) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/revalidate/route.ts:12](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/revalidate/route.ts#L12) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [app/api/revalidate/route.ts:58](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/revalidate/route.ts#L58) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [app/api/stripe/confirm/route.ts:12](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/stripe/confirm/route.ts#L12) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [app/api/stripe/create-checkout/route.ts:5](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/stripe/create-checkout/route.ts#L5) | Unresolved result flow for POST |
| 25 | `NEXT-IMAGE-001` | [app/(account)/orders/\[id\]/page.tsx:187](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28account%29/orders/%5Bid%5D/page.tsx#L187) | Cannot verify next/image#default width, height |
| 26 | `NEXT-IMAGE-001` | [app/(store)/cart/page.tsx:169](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28store%29/cart/page.tsx#L169) | Cannot verify next/image#default width, height |
| 27 | `NEXT-IMAGE-001` | [app/(store)/products/\[slug\]/page.tsx:139](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28store%29/products/%5Bslug%5D/page.tsx#L139) | Cannot verify next/image#default width, height |
| 28 | `NEXT-IMAGE-001` | [app/(store)/products/\[slug\]/page.tsx:155](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28store%29/products/%5Bslug%5D/page.tsx#L155) | Cannot verify next/image#default width, height |
| 29 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:7](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/auth/%5B...nextauth%5D/route.ts#L7) | Unresolved entry GET |
| 30 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:7](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/auth/%5B...nextauth%5D/route.ts#L7) | Unresolved entry POST |
| 31 | `NEXT-ISR-001` | [app/api/auth/register/route.ts:7](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/auth/register/route.ts#L7) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [app/api/newsletter/route.ts:9](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/newsletter/route.ts#L9) | Unsupported invocation path |
| 33 | `NEXT-ISR-001` | [app/api/revalidate/route.ts:12](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/revalidate/route.ts#L12) | Unsupported invocation path |
| 34 | `NEXT-ISR-001` | [app/api/revalidate/route.ts:58](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/revalidate/route.ts#L58) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [app/api/stripe/confirm/route.ts:12](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/stripe/confirm/route.ts#L12) | Unresolved invocation target |
| 36 | `NEXT-ISR-001` | [app/api/stripe/create-checkout/route.ts:5](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/stripe/create-checkout/route.ts#L5) | Unresolved invocation target |
| 37 | `NEXT-LINK-001` | [components/admin-nav.tsx:30](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/components/admin-nav.tsx#L30) | Cannot verify next/link#default href, as |
| 38 | `NEXT-LINK-001` | [components/header.tsx:35](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/components/header.tsx#L35) | Cannot verify next/link#default href, as |
| 39 | `NEXT-LINK-001` | [components/header.tsx:91](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/components/header.tsx#L91) | Cannot verify next/link#default href, as |
| 40 | `NEXT-REVALIDATE-001` | [app/api/revalidate/route.ts:32](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/revalidate/route.ts#L32) | A condition decides whether next/cache#revalidateTag runs |
| 41 | `NEXT-REVALIDATE-001` | [app/api/revalidate/route.ts:78](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/revalidate/route.ts#L78) | A condition decides whether next/cache#revalidateTag runs |
| 42 | `NEXT-RSC-001` | [app/(account)/orders/\[id\]/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28account%29/orders/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-RSC-001` | [app/(account)/orders/\[id\]/success/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28account%29/orders/%5Bid%5D/success/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-RSC-001` | [app/(account)/orders/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28account%29/orders/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-RSC-001` | [app/(store)/checkout/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28store%29/checkout/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-RSC-001` | [app/(store)/products/\[slug\]/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/%28store%29/products/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-RSC-001` | [app/admin/orders/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/admin/orders/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-RSC-001` | [app/auth/signin/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/auth/signin/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-RSC-001` | [app/auth/signup/page.tsx:1](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/auth/signup/page.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXTAUTH-002` | [app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Cannot verify next-auth#default providers |
| 51 | `NEXTAUTH-003` | [proxy.ts:26](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/proxy.ts#L26) | Cannot verify next-auth/jwt#getToken req |
| 52 | `RESEND-004` | [lib/emails.ts:7](https://github.com/SatvikPraveen/Nextjs-Ecommerce/blob/5784eff28b60280ad6e711efe306e38eb8ded277/lib/emails.ts#L7) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.0 | 0 | 242 | 41 | 792 |
| `zod` | 4.6.7 | 0 | 129 | 0 | 0 |
| `react` | 19.3.1 | 0 | 73 | 0 | 0 |
| `react-hook-form` | 7.93.0 | 0 | 20 | 0 | 0 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 14 |
| `stripe` | 14.25.0 | 0 | 0 | 0 | 13 |
| `@aws-sdk/client-s3` | 3.1185.0 | 0 | 3 | 6 | 1 |
| `next-auth` | 4.24.15 | 0 | 8 | 2 | 0 |
| `resend` | 6.42.0 | 0 | 8 | 1 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 5 |
| `date-fns` | 4.4.0 | 0 | 0 | 2 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 0 | 0 | 0 |
| `nodemailer` | 10.6.3 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **483** | **52** | **825** |

<details>
<summary>Results by rule (76 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 3 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 3 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 2 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 18 | 0 | 335 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 27 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 353 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 36 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 10 | 8 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 13 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 8 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 4 | 3 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 8 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 64 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 19 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 33 | 2 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 2 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 49 | 8 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 8 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 29 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 18 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 7 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 18 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 40 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 7 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 4 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 4 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 4 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 4 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 4 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 4 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 4 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 0 | 1 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 0 | 1 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 0 | 1 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 0 | 0 | 3 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 0 | 0 | 2 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 26 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 92 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.22.0 (rules cover 7.x), `@tanstack/react-table` 8.21.3 (rules cover 9.x), `stripe` 14.25.0 (rules cover 23.x), `tailwindcss` 3.4.19 (rules cover 4.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/react`, `nodemailer`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 64 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@axe-core/react`, `@eslint/eslintrc`, `@eslint/js`, `@hookform/resolvers`, `@jest/globals`, `@next-auth/prisma-adapter`, `@next/font`, `@radix-ui/react-dialog`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@react-email/components`, `@stripe/stripe-js`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/jest`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vercel/analytics`, `@vercel/speed-insights`, `autoprefixer`, `bcryptjs`, `class-variance-authority`, `clsx`, `cmdk`, `cypress`, `cypress-axe`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `glob`, `globals`, `jest`, `jest-axe`, `jest-environment-jsdom`, `jest-junit`, `jest-mock-extended`, `lighthouse`, `lucide-react`, `nanoid`, `next-themes`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `react-email`, `react-hot-toast`, `rimraf`, `schema-dts`, `sharp`, `tailwind-merge`, `tailwindcss-animate`, `ts-jest`, `tsx`, `typescript`, `wait-on`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SatvikPraveen/Nextjs-Ecommerce.git
cd Nextjs-Ecommerce
git checkout 5784eff28b60280ad6e711efe306e38eb8ded277
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
