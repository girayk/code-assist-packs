# AhmedElshenawy0/wonder2

The scan reported no problems. 92 of the 854 checks stayed open.

| | |
|---|---|
| Project | [AhmedElshenawy0/wonder2](https://github.com/AhmedElshenawy0/wonder2) |
| Commit | [`e88cb30`](https://github.com/AhmedElshenawy0/wonder2/tree/e88cb3088be49385902c5948a3df5ca4d9b13d6f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 108 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 854 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 290 | The code follows the rule |
| Open | 92 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 472 | The rule does not concern this place or the installed version |
| **Total** | **854** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AhmedElshenawy0__wonder2.csv](AhmedElshenawy0__wonder2.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 43 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 24 | Another function builds it. |
| The call cannot be followed | 20 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| The code may not run | 2 | It depends on a condition that the source does not settle. |
| **Total** | **92** | |

<details>
<summary>All 92 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [app/store/api-calls/productApis.ts:67](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/store/api-calls/productApis.ts#L67) | A condition decides whether axios#default.get runs |
| 2 | `AXIOS-009` | [app/store/api-calls/productApis.ts:67](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/store/api-calls/productApis.ts#L67) | A condition decides whether axios#default.get runs |
| 3 | `AXIOS-012` | [app/store/api-calls/productApis.ts:67](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/store/api-calls/productApis.ts#L67) | A condition decides whether axios#default.get runs |
| 4 | `JWT-002` | [utils/generateToken.ts:9](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/utils/generateToken.ts#L9) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-002` | [utils/mail.ts:25](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/utils/mail.ts#L25) | Unresolved argument of jsonwebtoken#default.sign |
| 6 | `JWT-003` | [app/api/verify-email/route.ts:19](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/verify-email/route.ts#L19) | Unresolved argument of jsonwebtoken#default.verify |
| 7 | `JWT-003` | [utils/verifyToken.ts:5](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/utils/verifyToken.ts#L5) | Unresolved argument of jsonwebtoken#default.verify |
| 8 | `JWT-004` | [app/api/verify-email/route.ts:19](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/verify-email/route.ts#L19) | Unresolved argument of jsonwebtoken#default.verify |
| 9 | `JWT-004` | [utils/verifyToken.ts:5](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/utils/verifyToken.ts#L5) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `NEXT-ACTION-001` | [components/admin/sidebar/Links.tsx:72](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/admin/sidebar/Links.tsx#L72) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [components/admin/sidebar/Links.tsx:72](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/admin/sidebar/Links.tsx#L72) | Conditional module reachability |
| 12 | `NEXT-HANDLER-001` | [app/api/articles/\[id\]/route.ts:4](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/articles/%5Bid%5D/route.ts#L4) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/articles/route.ts:5](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/articles/route.ts#L5) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [app/api/articles/route.ts:18](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/articles/route.ts#L18) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Unresolved entry GET |
| 16 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Unresolved entry POST |
| 17 | `NEXT-HANDLER-001` | [app/api/product/\[id\]/route.ts:16](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/%5Bid%5D/route.ts#L16) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [app/api/product/\[id\]/route.ts:50](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/%5Bid%5D/route.ts#L50) | Unresolved result flow for DELETE |
| 19 | `NEXT-HANDLER-001` | [app/api/product/\[id\]/route.ts:90](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/%5Bid%5D/route.ts#L90) | Unresolved result flow for PUT |
| 20 | `NEXT-HANDLER-001` | [app/api/product/available-product/route.ts:4](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/available-product/route.ts#L4) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/product/category/\[name\]/route.ts:12](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/category/%5Bname%5D/route.ts#L12) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [app/api/product/recordSale/route.ts:5](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/recordSale/route.ts#L5) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [app/api/product/recordSale/route.ts:72](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/recordSale/route.ts#L72) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [app/api/product/route.ts:6](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/route.ts#L6) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [app/api/product/route.ts:21](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/route.ts#L21) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [app/api/sendEmail/route.ts:5](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/sendEmail/route.ts#L5) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [app/api/users/\[id\]/route.ts:19](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/%5Bid%5D/route.ts#L19) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [app/api/users/\[id\]/route.ts:41](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/%5Bid%5D/route.ts#L41) | Unresolved result flow for PUT |
| 29 | `NEXT-HANDLER-001` | [app/api/users/\[id\]/route.ts:98](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/%5Bid%5D/route.ts#L98) | Unresolved result flow for DELETE |
| 30 | `NEXT-HANDLER-001` | [app/api/users/login/route.ts:17](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/login/route.ts#L17) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [app/api/users/register/route.ts:19](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/register/route.ts#L19) | Unresolved result flow for POST |
| 32 | `NEXT-HANDLER-001` | [app/api/users/route.ts:4](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/route.ts#L4) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [app/api/verify-email/route.ts:7](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/verify-email/route.ts#L7) | Unresolved result flow for GET |
| 34 | `NEXT-IMAGE-001` | [app/about/page.tsx:13](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/about/page.tsx#L13) | Cannot verify next/image#default width, height |
| 35 | `NEXT-IMAGE-001` | [app/about/page.tsx:36](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/about/page.tsx#L36) | Cannot verify next/image#default width, height |
| 36 | `NEXT-IMAGE-001` | [app/about/page.tsx:69](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/about/page.tsx#L69) | Cannot verify next/image#default width, height |
| 37 | `NEXT-IMAGE-001` | [app/about/page.tsx:90](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/about/page.tsx#L90) | Cannot verify next/image#default width, height |
| 38 | `NEXT-IMAGE-001` | [app/about/page.tsx:128](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/about/page.tsx#L128) | Cannot verify next/image#default width, height |
| 39 | `NEXT-IMAGE-001` | [app/about/page.tsx:129](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/about/page.tsx#L129) | Cannot verify next/image#default width, height |
| 40 | `NEXT-IMAGE-001` | [components/admin/products/AllProducts.tsx:123](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/admin/products/AllProducts.tsx#L123) | Cannot verify next/image#default width, height |
| 41 | `NEXT-IMAGE-001` | [components/admin/products/UploadImage.tsx:44](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/admin/products/UploadImage.tsx#L44) | Cannot verify next/image#default width, height |
| 42 | `NEXT-IMAGE-001` | [components/all-Products/ProductCard.tsx:30](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/all-Products/ProductCard.tsx#L30) | Cannot verify next/image#default width, height |
| 43 | `NEXT-IMAGE-001` | [components/articles/AllArticles.tsx:12](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/AllArticles.tsx#L12) | Cannot verify next/image#default width, height |
| 44 | `NEXT-IMAGE-001` | [components/articles/AllArticles.tsx:36](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/AllArticles.tsx#L36) | Cannot verify next/image#default width, height |
| 45 | `NEXT-IMAGE-001` | [components/articles/AllArticles.tsx:52](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/AllArticles.tsx#L52) | Cannot verify next/image#default width, height |
| 46 | `NEXT-IMAGE-001` | [components/articles/AllArticles.tsx:68](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/AllArticles.tsx#L68) | Cannot verify next/image#default width, height |
| 47 | `NEXT-IMAGE-001` | [components/articles/AllArticles.tsx:86](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/AllArticles.tsx#L86) | Cannot verify next/image#default width, height |
| 48 | `NEXT-IMAGE-001` | [components/articles/AllArticles.tsx:102](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/AllArticles.tsx#L102) | Cannot verify next/image#default width, height |
| 49 | `NEXT-IMAGE-001` | [components/articles/CareArticle.tsx:12](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/CareArticle.tsx#L12) | Cannot verify next/image#default width, height |
| 50 | `NEXT-IMAGE-001` | [components/articles/CareArticle.tsx:37](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/CareArticle.tsx#L37) | Cannot verify next/image#default width, height |
| 51 | `NEXT-IMAGE-001` | [components/articles/CareArticle.tsx:55](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/CareArticle.tsx#L55) | Cannot verify next/image#default width, height |
| 52 | `NEXT-IMAGE-001` | [components/articles/CareArticle.tsx:77](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/CareArticle.tsx#L77) | Cannot verify next/image#default width, height |
| 53 | `NEXT-IMAGE-001` | [components/articles/CareArticle.tsx:99](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/articles/CareArticle.tsx#L99) | Cannot verify next/image#default width, height |
| 54 | `NEXT-IMAGE-001` | [components/cart/CartComponent.tsx:72](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/cart/CartComponent.tsx#L72) | Cannot verify next/image#default width, height |
| 55 | `NEXT-IMAGE-001` | [components/cart/CartPopup.tsx:73](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/cart/CartPopup.tsx#L73) | Cannot verify next/image#default width, height |
| 56 | `NEXT-IMAGE-001` | [components/home/Banner/Banner.tsx:48](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/home/Banner/Banner.tsx#L48) | Cannot verify next/image#default width, height |
| 57 | `NEXT-IMAGE-001` | [components/home/Banner/Banner.tsx:54](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/home/Banner/Banner.tsx#L54) | Cannot verify next/image#default width, height |
| 58 | `NEXT-IMAGE-001` | [components/home/Category/Category.tsx:51](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/home/Category/Category.tsx#L51) | Cannot verify next/image#default width, height |
| 59 | `NEXT-IMAGE-001` | [components/home/Collections/Collections.tsx:14](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/home/Collections/Collections.tsx#L14) | Cannot verify next/image#default width, height |
| 60 | `NEXT-IMAGE-001` | [components/home/Model/Model.tsx:12](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/home/Model/Model.tsx#L12) | Cannot verify next/image#default width, height |
| 61 | `NEXT-IMAGE-001` | [components/home/Model/Model.tsx:14](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/home/Model/Model.tsx#L14) | Cannot verify next/image#default width, height |
| 62 | `NEXT-IMAGE-001` | [components/home/Model/Model.tsx:37](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/home/Model/Model.tsx#L37) | Cannot verify next/image#default width, height |
| 63 | `NEXT-IMAGE-001` | [components/home/Reviews/Reviews.tsx:52](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/home/Reviews/Reviews.tsx#L52) | Cannot verify next/image#default width, height |
| 64 | `NEXT-IMAGE-001` | [components/home/bestSection/Card.tsx:39](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/home/bestSection/Card.tsx#L39) | Cannot verify next/image#default width, height |
| 65 | `NEXT-IMAGE-001` | [components/one-product/Product.tsx:71](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/one-product/Product.tsx#L71) | Cannot verify next/image#default width, height |
| 66 | `NEXT-ISR-001` | [app/api/articles/\[id\]/route.ts:4](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/articles/%5Bid%5D/route.ts#L4) | Unsupported invocation path |
| 67 | `NEXT-ISR-001` | [app/api/articles/route.ts:5](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/articles/route.ts#L5) | Unsupported invocation path |
| 68 | `NEXT-ISR-001` | [app/api/articles/route.ts:18](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/articles/route.ts#L18) | Unsupported invocation path |
| 69 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Unresolved entry GET |
| 70 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Unresolved entry POST |
| 71 | `NEXT-ISR-001` | [app/api/product/\[id\]/route.ts:16](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/%5Bid%5D/route.ts#L16) | Unsupported invocation path |
| 72 | `NEXT-ISR-001` | [app/api/product/\[id\]/route.ts:50](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/%5Bid%5D/route.ts#L50) | Unsupported invocation path |
| 73 | `NEXT-ISR-001` | [app/api/product/\[id\]/route.ts:90](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/%5Bid%5D/route.ts#L90) | Unsupported invocation path |
| 74 | `NEXT-ISR-001` | [app/api/product/available-product/route.ts:4](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/available-product/route.ts#L4) | Unresolved invocation target |
| 75 | `NEXT-ISR-001` | [app/api/product/category/\[name\]/route.ts:12](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/category/%5Bname%5D/route.ts#L12) | Unsupported invocation path |
| 76 | `NEXT-ISR-001` | [app/api/product/recordSale/route.ts:5](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/recordSale/route.ts#L5) | Unsupported invocation path |
| 77 | `NEXT-ISR-001` | [app/api/product/recordSale/route.ts:72](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/recordSale/route.ts#L72) | Unresolved invocation target |
| 78 | `NEXT-ISR-001` | [app/api/product/route.ts:6](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/route.ts#L6) | Unresolved invocation target |
| 79 | `NEXT-ISR-001` | [app/api/product/route.ts:21](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/product/route.ts#L21) | Unsupported invocation path |
| 80 | `NEXT-ISR-001` | [app/api/sendEmail/route.ts:5](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/sendEmail/route.ts#L5) | Unresolved invocation target |
| 81 | `NEXT-ISR-001` | [app/api/users/\[id\]/route.ts:19](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/%5Bid%5D/route.ts#L19) | Unresolved invocation target |
| 82 | `NEXT-ISR-001` | [app/api/users/\[id\]/route.ts:41](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/%5Bid%5D/route.ts#L41) | Unresolved invocation target |
| 83 | `NEXT-ISR-001` | [app/api/users/\[id\]/route.ts:98](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/%5Bid%5D/route.ts#L98) | Unresolved invocation target |
| 84 | `NEXT-ISR-001` | [app/api/users/login/route.ts:17](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/login/route.ts#L17) | Unsupported invocation path |
| 85 | `NEXT-ISR-001` | [app/api/users/register/route.ts:19](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/register/route.ts#L19) | Unsupported invocation path |
| 86 | `NEXT-ISR-001` | [app/api/users/route.ts:4](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/users/route.ts#L4) | Unsupported invocation path |
| 87 | `NEXT-ISR-001` | [app/api/verify-email/route.ts:7](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/api/verify-email/route.ts#L7) | Unresolved invocation target |
| 88 | `NEXT-LINK-001` | [components/admin/sidebar/Links.tsx:55](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/components/admin/sidebar/Links.tsx#L55) | Cannot verify next/link#default href, as |
| 89 | `NEXTAUTH-003` | [proxy.ts:10](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/proxy.ts#L10) | Cannot verify next-auth/jwt#getToken req |
| 90 | `RTK-009` | [app/store/slices/article-slice.ts:8](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/store/slices/article-slice.ts#L8) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 91 | `RTK-009` | [app/store/slices/product-slice.ts:38](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/store/slices/product-slice.ts#L38) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 92 | `RTK-009` | [app/store/slices/user-slice.ts:20](https://github.com/AhmedElshenawy0/wonder2/blob/e88cb3088be49385902c5948a3df5ca4d9b13d6f/app/store/slices/user-slice.ts#L20) | Cannot verify @reduxjs/toolkit#createSlice initialState |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.0.10 | 0 | 153 | 79 | 389 |
| `axios` | 1.13.2 | 0 | 29 | 3 | 28 |
| `react` | 19.2.3 | 0 | 50 | 0 | 0 |
| `@reduxjs/toolkit` | 2.11.2 | 0 | 40 | 3 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 16 | 6 | 10 |
| `nodemailer` | 7.0.11 | 0 | 0 | 0 | 20 |
| `@prisma/client` | 6.19.1 | 0 | 0 | 0 | 14 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 11 |
| `next-auth` | 4.24.13 | 0 | 2 | 1 | 0 |
| `jose` | 5.10.0 | 0 | 0 | 0 | 0 |
| `mongoose` | 8.20.3 | 0 | 0 | 0 | 0 |
| `openai` | 4.104.0 | 0 | 0 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **290** | **92** | **472** |

<details>
<summary>Results by rule (86 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 15 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 8 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 8 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 6 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 8 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 6 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 2 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 2 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 1 | 136 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 30 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 1 | 136 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 14 | 0 | 22 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 11 | 0 | 7 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 14 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 22 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 32 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 22 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 24 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 18 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 38 | 0 | 7 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 22 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 32 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 17 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-006`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 2 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 2 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 22 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 26 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 3 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 3 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 3 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 3 | 0 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 13 | 0 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 13 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 3 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 8 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.1 (rules cover 7.x), `jose` 5.10.0 (rules cover 6.x), `mongoose` 8.20.3 (rules cover 9.x), `nodemailer` 7.0.11 (rules cover 10.x), `openai` 4.104.0 (rules cover 7.x), `tailwindcss` 3.4.19 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `passport`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@material-tailwind/react`, `@next-auth/prisma-adapter`, `@types/bcryptjs`, `@types/cookie`, `@types/js-cookie`, `@types/jsonwebtoken`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/react-redux`, `@types/react-slick`, `bcryptjs`, `chart.js`, `cloudinary`, `clsx`, `cookie`, `crypto`, `eslint`, `eslint-config-next`, `express-session`, `flyonui`, `framer-motion`, `gsap`, `js-cookie`, `jwt-decode`, `mini-svg-data-uri`, `next-client-cookies`, `next-video`, `next-videos`, `next-view-transitions`, `passport-google-oauth20`, `passport-local`, `postcss`, `prisma`, `react-chartjs-2`, `react-cool-onclickoutside`, `react-hot-toast`, `react-icons`, `react-player`, `react-redux`, `react-slick`, `react-toastify`, `react-use-measure`, `sharp`, `slick-carousel`, `sweetalert2`, `swiper`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AhmedElshenawy0/wonder2.git
cd wonder2
git checkout e88cb3088be49385902c5948a3df5ca4d9b13d6f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
