# NextJSTemplates/play-nextjs

The scan reported no problems. 47 of the 507 checks stayed open.

| | |
|---|---|
| Project | [NextJSTemplates/play-nextjs](https://github.com/NextJSTemplates/play-nextjs) |
| Commit | [`8347336`](https://github.com/NextJSTemplates/play-nextjs/tree/8347336127f3c903cf380bd98f3e08415251d38a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 83 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 507 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 184 | The code follows the rule |
| Open | 47 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 276 | The rule does not concern this place or the installed version |
| **Total** | **507** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [NextJSTemplates__play-nextjs.csv](NextJSTemplates__play-nextjs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 9 | Another function builds it. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **47** | |

<details>
<summary>All 47 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/app/(site)/blogs/\[slug\]/page.tsx:130](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/%28site%29/blogs/%5Bslug%5D/page.tsx#L130) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/components/Blog/SingleBlog.tsx:24](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Blog/SingleBlog.tsx#L24) | Unresolved argument of date-fns#format |
| 3 | `NEXT-FETCH-001` | [src/app/(site)/blogs/\[slug\]/page.tsx:1](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/%28site%29/blogs/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/(site)/blogs/page.tsx:1](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/%28site%29/blogs/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 6 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/forgot-password/reset/route.ts:6](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/forgot-password/reset/route.ts#L6) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/forgot-password/update/route.ts:5](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/forgot-password/update/route.ts#L5) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [src/app/api/forgot-password/verify-token/route.ts:4](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/forgot-password/verify-token/route.ts#L4) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [src/app/api/payment/route.ts:4](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/payment/route.ts#L4) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [src/app/api/register/route.ts:5](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/register/route.ts#L5) | Unresolved result flow for POST |
| 12 | `NEXT-IMAGE-001` | [src/app/(site)/blogs/\[slug\]/page.tsx:90](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/%28site%29/blogs/%5Bslug%5D/page.tsx#L90) | Cannot verify next/image#default width, height |
| 13 | `NEXT-IMAGE-001` | [src/app/(site)/blogs/\[slug\]/page.tsx:101](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/%28site%29/blogs/%5Bslug%5D/page.tsx#L101) | Cannot verify next/image#default width, height |
| 14 | `NEXT-IMAGE-001` | [src/components/Blog/PopularArticle.tsx:17](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Blog/PopularArticle.tsx#L17) | Cannot verify next/image#default width, height |
| 15 | `NEXT-IMAGE-001` | [src/components/Blog/SingleBlog.tsx:13](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Blog/SingleBlog.tsx#L13) | Cannot verify next/image#default width, height |
| 16 | `NEXT-IMAGE-001` | [src/components/Clients/SingleClient.tsx:10](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Clients/SingleClient.tsx#L10) | Cannot verify next/image#default width, height |
| 17 | `NEXT-IMAGE-001` | [src/components/Clients/SingleClient.tsx:17](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Clients/SingleClient.tsx#L17) | Cannot verify next/image#default width, height |
| 18 | `NEXT-IMAGE-001` | [src/components/Header/index.tsx:81](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Header/index.tsx#L81) | Cannot verify next/image#default width, height |
| 19 | `NEXT-IMAGE-001` | [src/components/Team/SingleTeam.tsx:12](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Team/SingleTeam.tsx#L12) | Cannot verify next/image#default width, height |
| 20 | `NEXT-IMAGE-001` | [src/components/Testimonials/SingleTestimonial.tsx:37](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Testimonials/SingleTestimonial.tsx#L37) | Cannot verify next/image#default width, height |
| 21 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 22 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 23 | `NEXT-ISR-001` | [src/app/api/forgot-password/reset/route.ts:6](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/forgot-password/reset/route.ts#L6) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [src/app/api/forgot-password/update/route.ts:5](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/forgot-password/update/route.ts#L5) | Unresolved invocation target |
| 25 | `NEXT-ISR-001` | [src/app/api/forgot-password/verify-token/route.ts:4](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/forgot-password/verify-token/route.ts#L4) | Unresolved invocation target |
| 26 | `NEXT-ISR-001` | [src/app/api/payment/route.ts:4](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/payment/route.ts#L4) | Unresolved invocation target |
| 27 | `NEXT-ISR-001` | [src/app/api/register/route.ts:5](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/register/route.ts#L5) | Unresolved invocation target |
| 28 | `NEXT-LINK-001` | [src/components/Blog/TagButton.tsx:5](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Blog/TagButton.tsx#L5) | Cannot verify next/link#default href, as |
| 29 | `NEXT-LINK-001` | [src/components/Clients/SingleClient.tsx:9](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Clients/SingleClient.tsx#L9) | Cannot verify next/link#default href, as |
| 30 | `NEXT-LINK-001` | [src/components/Features/SingleFeature.tsx:19](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Features/SingleFeature.tsx#L19) | Cannot verify next/link#default href, as |
| 31 | `NEXT-LINK-001` | [src/components/Header/index.tsx:144](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Header/index.tsx#L144) | Cannot verify next/link#default href, as |
| 32 | `NEXT-LINK-001` | [src/components/Header/index.tsx:154](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Header/index.tsx#L154) | Cannot verify next/link#default href, as |
| 33 | `NEXT-LINK-001` | [src/components/Header/index.tsx:227](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Header/index.tsx#L227) | Cannot verify next/link#default href, as |
| 34 | `NEXT-LINK-001` | [src/components/Team/SingleTeam.tsx:249](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Team/SingleTeam.tsx#L249) | Cannot verify next/link#default href, as |
| 35 | `NEXT-LINK-001` | [src/components/Team/SingleTeam.tsx:268](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Team/SingleTeam.tsx#L268) | Cannot verify next/link#default href, as |
| 36 | `NEXT-LINK-001` | [src/components/Team/SingleTeam.tsx:287](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/components/Team/SingleTeam.tsx#L287) | Cannot verify next/link#default href, as |
| 37 | `NEXT-RSC-001` | [src/app/(site)/blogs/\[slug\]/page.tsx:1](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/%28site%29/blogs/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-RSC-001` | [src/app/(site)/blogs/page.tsx:1](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/%28site%29/blogs/page.tsx#L1) | Unresolved nested view calls |
| 39 | `NODEMAILER-011` | [src/utils/email.ts:25](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/utils/email.ts#L25) | Cannot verify nodemailer#default.createTransport otp.code, otp.origin |
| 40 | `PRISMA-011` | [src/utils/prismaDB.ts:12](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/utils/prismaDB.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 41 | `PRISMA-012` | [src/utils/prismaDB.ts:12](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/utils/prismaDB.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 42 | `PRISMA-015` | [src/utils/prismaDB.ts:12](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/utils/prismaDB.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 43 | `PRISMA-016` | [src/utils/prismaDB.ts:12](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/utils/prismaDB.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 44 | `PRISMA-017` | [src/utils/prismaDB.ts:12](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/utils/prismaDB.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 45 | `PRISMA-018` | [src/utils/prismaDB.ts:12](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/utils/prismaDB.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 46 | `PRISMA-019` | [src/utils/prismaDB.ts:12](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/utils/prismaDB.ts#L12) | A condition decides whether @prisma/client#PrismaClient runs |
| 47 | `STRIPE-002` | [src/app/api/payment/route.ts:5](https://github.com/NextJSTemplates/play-nextjs/blob/8347336127f3c903cf380bd98f3e08415251d38a/src/app/api/payment/route.ts#L5) | Unresolved argument of stripe#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 0 | 153 | 36 | 265 |
| `axios` | 1.22.0 | 0 | 9 | 0 | 7 |
| `nodemailer` | 10.6.11 | 0 | 6 | 1 | 3 |
| `@prisma/client` | 7.0.1 | 0 | 1 | 7 | 0 |
| `react` | 19.3.1 | 0 | 8 | 0 | 0 |
| `stripe` | 23.4.0 | 0 | 6 | 1 | 1 |
| `date-fns` | 4.4.0 | 0 | 0 | 2 | 0 |
| `next-auth` | 4.24.15 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **184** | **47** | **276** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 4 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 3 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 4 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 89 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 17 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 89 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 24 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 10 | 2 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 9 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 7 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 9 | 20 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 7 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 57 | 9 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 12 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 46 | 2 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 7 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 18 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 11 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 1 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 1 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 1 | 0 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/prisma-adapter`, `@prisma/adapter-pg`, `@tailwindcss/postcss`, `@types/bcrypt`, `@types/node`, `@types/nodemailer`, `@types/prismjs`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bcrypt`, `dotenv`, `eslint`, `eslint-config-next`, `gray-matter`, `next-themes`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `prismjs`, `react-hot-toast`, `remark`, `remark-html`, `tailgrids`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/NextJSTemplates/play-nextjs.git
cd play-nextjs
git checkout 8347336127f3c903cf380bd98f3e08415251d38a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
