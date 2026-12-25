# ECH-ExcellenceCoachingHub/muzikax

The scan reported no problems. 78 of the 1,406 checks stayed open.

| | |
|---|---|
| Project | [ECH-ExcellenceCoachingHub/muzikax](https://github.com/ECH-ExcellenceCoachingHub/muzikax) |
| Commit | [`708a4d9`](https://github.com/ECH-ExcellenceCoachingHub/muzikax/tree/708a4d994fb498e2ca2ac511b4fa9e269948a113) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 571 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,406 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 978 | The code follows the rule |
| Open | 78 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 350 | The rule does not concern this place or the installed version |
| **Total** | **1,406** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ECH-ExcellenceCoachingHub__muzikax.csv](ECH-ExcellenceCoachingHub__muzikax.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 54 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 14 | For example, a function builds the configuration. |
| No separate reason recorded | 6 | Usually a project-wide gap, listed below, keeps these checks open. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **78** | |

The scan also recorded these project-wide gaps:

- Syntax error TS1128 ([frontend/src/app/beats/page.js:307](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L307))
- Syntax error TS1128 ([frontend/src/app/beats/page.js:322](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L322))
- Syntax error TS1005 ([frontend/src/components/TrackCard.js:134](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/TrackCard.js#L134))
- Syntax error TS1005 ([frontend/src/components/TrackCard.js:81](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/TrackCard.js#L81))
- Syntax error TS1005 ([frontend/src/app/beats/page.js:248](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L248))
- Syntax error TS1005 ([frontend/src/components/TrackCard.js:123](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/TrackCard.js#L123))
- Multiple configuration files
- Syntax error TS1005 ([frontend/src/app/beats/page.js:306](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L306))
- Syntax error TS1005 ([frontend/src/app/beats/page.js:322](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L322))
- Syntax error TS1128 ([frontend/src/app/beats/page.js:323](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L323))

<details>
<summary>All 78 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [backend/src/utils/s3-cloudfront.js:42](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/s3-cloudfront.js#L42) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 2 | `AWS-S3-004` | [backend/src/utils/s3.ts:60](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/s3.ts#L60) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 3 | `AWS-S3-004` | [backend/src/utils/s3.ts:100](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/s3.ts#L100) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 4 | `AWS-S3-004` | [backend/src/utils/s3.ts:147](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/s3.ts#L147) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 5 | `AWS-S3-004` | [backend/src/utils/s3.ts:165](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/s3.ts#L165) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 6 | `AWS-S3-004` | [backend/test-aws-credentials.js:51](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-aws-credentials.js#L51) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 7 | `AWS-S3-005` | [backend/src/utils/s3-cloudfront.js:42](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/s3-cloudfront.js#L42) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 8 | `AWS-S3-005` | [backend/src/utils/s3.ts:60](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/s3.ts#L60) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 9 | `AWS-S3-005` | [backend/src/utils/s3.ts:100](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/s3.ts#L100) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `AWS-S3-005` | [backend/src/utils/s3.ts:147](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/s3.ts#L147) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 11 | `AWS-S3-005` | [backend/src/utils/s3.ts:165](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/s3.ts#L165) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Key |
| 12 | `AXIOS-005` | [backend/test-email-notifications-and-2fa.js:52](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-email-notifications-and-2fa.js#L52) | Cannot verify axios#default baseUrl, withXsrfToken |
| 13 | `AXIOS-006` | [backend/src/controllers/stemController.js:160](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/controllers/stemController.js#L160) | A condition decides whether axios#default.get runs |
| 14 | `AXIOS-008` | [backend/test-email-notifications-and-2fa.js:52](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-email-notifications-and-2fa.js#L52) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 15 | `AXIOS-009` | [backend/src/controllers/stemController.js:160](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/controllers/stemController.js#L160) | A condition decides whether axios#default.get runs |
| 16 | `AXIOS-011` | [backend/test-email-notifications-and-2fa.js:52](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-email-notifications-and-2fa.js#L52) | Cannot verify axios#default validateStatus |
| 17 | `AXIOS-012` | [backend/src/controllers/stemController.js:160](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/controllers/stemController.js#L160) | A condition decides whether axios#default.get runs |
| 18 | `JWT-002` | [backend/src/utils/jwt.ts:25](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/jwt.ts#L25) | Unresolved argument of jsonwebtoken#sign |
| 19 | `JWT-002` | [backend/src/utils/jwt.ts:40](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/jwt.ts#L40) | Unresolved argument of jsonwebtoken#sign |
| 20 | `JWT-002` | [backend/test-admin-api.js:62](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-admin-api.js#L62) | Unresolved argument of jsonwebtoken#default.sign |
| 21 | `JWT-002` | [backend/test-jwt-tokens.js:52](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-jwt-tokens.js#L52) | Unresolved argument of jsonwebtoken#default.sign |
| 22 | `JWT-002` | [backend/test-jwt-tokens.js:65](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-jwt-tokens.js#L65) | Unresolved argument of jsonwebtoken#default.sign |
| 23 | `JWT-003` | [backend/src/utils/jwt.ts:48](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/jwt.ts#L48) | Unresolved argument of jsonwebtoken#verify |
| 24 | `JWT-003` | [backend/src/utils/jwt.ts:62](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/jwt.ts#L62) | Unresolved argument of jsonwebtoken#verify |
| 25 | `JWT-003` | [backend/test-jwt-tokens.js:78](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-jwt-tokens.js#L78) | Unresolved argument of jsonwebtoken#default.verify |
| 26 | `JWT-003` | [backend/test-jwt-tokens.js:87](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-jwt-tokens.js#L87) | Unresolved argument of jsonwebtoken#default.verify |
| 27 | `JWT-003` | [backend/test-jwt-tokens.js:100](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-jwt-tokens.js#L100) | Unresolved argument of jsonwebtoken#default.verify |
| 28 | `JWT-004` | [backend/src/utils/jwt.ts:48](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/jwt.ts#L48) | Unresolved argument of jsonwebtoken#verify |
| 29 | `JWT-004` | [backend/src/utils/jwt.ts:62](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/utils/jwt.ts#L62) | Unresolved argument of jsonwebtoken#verify |
| 30 | `JWT-004` | [backend/test-jwt-tokens.js:78](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-jwt-tokens.js#L78) | Unresolved argument of jsonwebtoken#default.verify |
| 31 | `JWT-004` | [backend/test-jwt-tokens.js:87](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/test-jwt-tokens.js#L87) | Unresolved argument of jsonwebtoken#default.verify |
| 32 | `MONGOOSE-010` | [backend/src/models/ConversationMemory.js:59](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/models/ConversationMemory.js#L59) | Cannot verify mongoose#default.Schema background |
| 33 | `MONGOOSE-010` | [backend/src/models/DailyStats.js:83](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/models/DailyStats.js#L83) | Cannot verify mongoose#default.Schema background |
| 34 | `MONGOOSE-010` | [backend/src/models/DailyStats.js:84](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/models/DailyStats.js#L84) | Cannot verify mongoose#default.Schema background |
| 35 | `MONGOOSE-010` | [backend/src/models/DailyStats.js:85](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/models/DailyStats.js#L85) | Cannot verify mongoose#default.Schema background |
| 36 | `MONGOOSE-010` | [backend/src/models/OTP.js:42](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/models/OTP.js#L42) | Cannot verify mongoose#default.Schema background |
| 37 | `MULTER-004` | [backend/src/routes/uploadRoutes.js:15](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/routes/uploadRoutes.js#L15) | Cannot verify multer#default limits.fileSize |
| 38 | `NEXT-CONFIG-001` | [frontend/next.config.js:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 39 | `NEXT-CONFIG-001` | [frontend/next.config.ts:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 40 | `NEXT-CONFIG-002` | [frontend/next.config.js:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.js#L1) | Unresolved configuration field distDir |
| 41 | `NEXT-CONFIG-002` | [frontend/next.config.ts:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.ts#L1) | Unresolved configuration field distDir |
| 42 | `NEXT-CONFIG-003` | [frontend/next.config.js:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.js#L1) | Unresolved configuration field basePath |
| 43 | `NEXT-CONFIG-003` | [frontend/next.config.ts:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.ts#L1) | Unresolved configuration field basePath |
| 44 | `NEXT-EXPORT-001` | [frontend/next.config.js:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.js#L1) | Unresolved configuration combination |
| 45 | `NEXT-EXPORT-001` | [frontend/next.config.ts:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.ts#L1) | Unresolved configuration combination |
| 46 | `NEXT-IMAGE-001` | [frontend/src/components/ModernMobileNav.tsx:212](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/ModernMobileNav.tsx#L212) | Cannot verify next/image#default width, height |
| 47 | `NEXT-IMAGE-001` | [frontend/src/components/ModernNavbar.tsx:266](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/ModernNavbar.tsx#L266) | Cannot verify next/image#default width, height |
| 48 | `NEXT-IMAGE-001` | [frontend/src/components/Sidebar.tsx:314](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/Sidebar.tsx#L314) | Cannot verify next/image#default width, height |
| 49 | `NEXT-LINK-001` | [frontend/src/app/admin/page.tsx:251](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/admin/page.tsx#L251) | Cannot verify next/link#default href, as |
| 50 | `NEXT-LINK-001` | [frontend/src/app/faq/page.tsx:148](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/faq/page.tsx#L148) | Cannot verify next/link#default href, as |
| 51 | `NEXT-LINK-001` | [frontend/src/app/help/page.tsx:235](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/help/page.tsx#L235) | Cannot verify next/link#default href, as |
| 52 | `NEXT-LINK-001` | [frontend/src/app/help/page.tsx:313](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/help/page.tsx#L313) | Cannot verify next/link#default href, as |
| 53 | `NEXT-LINK-001` | [frontend/src/components/Footer.tsx:104](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/Footer.tsx#L104) | Cannot verify next/link#default href, as |
| 54 | `NEXT-LINK-001` | [frontend/src/components/MixesHorizontalScroll.tsx:183](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/MixesHorizontalScroll.tsx#L183) | Cannot verify next/link#default href, as |
| 55 | `NEXT-LINK-001` | [frontend/src/components/MixesHorizontalScroll.tsx:209](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/MixesHorizontalScroll.tsx#L209) | Cannot verify next/link#default href, as |
| 56 | `NEXT-LINK-001` | [frontend/src/components/MobileNavbar.tsx:368](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/MobileNavbar.tsx#L368) | Cannot verify next/link#default href, as |
| 57 | `NEXT-LINK-001` | [frontend/src/components/Sidebar.tsx:204](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/Sidebar.tsx#L204) | Cannot verify next/link#default href, as |
| 58 | `NEXT-LINK-001` | [frontend/src/components/Sidebar.tsx:281](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/Sidebar.tsx#L281) | Cannot verify next/link#default href, as |
| 59 | `NEXT-LINK-001` | [frontend/src/components/Sidebar.tsx:296](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/Sidebar.tsx#L296) | Cannot verify next/link#default href, as |
| 60 | `NEXT-LINK-001` | [frontend/src/components/Sidebar.tsx:329](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/Sidebar.tsx#L329) | Cannot verify next/link#default href, as |
| 61 | `NEXT-LINK-001` | [frontend/src/components/StatusScreen.tsx:38](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/StatusScreen.tsx#L38) | Cannot verify next/link#default href, as |
| 62 | `NEXT-LINK-001` | [frontend/src/components/StatusScreen.tsx:102](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/StatusScreen.tsx#L102) | Cannot verify next/link#default href, as |
| 63 | `NEXT-LINK-001` | [frontend/src/components/admin/AdminNavList.tsx:42](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/admin/AdminNavList.tsx#L42) | Cannot verify next/link#default href, as |
| 64 | `NEXT-LINK-001` | [frontend/src/components/home/SectionHeader.tsx:37](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/components/home/SectionHeader.tsx#L37) | Cannot verify next/link#default href, as |
| 65 | `NEXT-LOCALE-001` | [frontend/next.config.js:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.js#L1) | Unresolved configuration combination |
| 66 | `NEXT-LOCALE-001` | [frontend/next.config.ts:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.ts#L1) | Unresolved configuration combination |
| 67 | `NEXT-TARGET-001` | [frontend/next.config.js:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.js#L1) | Unresolved configuration field target |
| 68 | `NEXT-TARGET-001` | [frontend/next.config.ts:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.ts#L1) | Unresolved configuration field target |
| 69 | `NEXT-WORKSPACE-001` | [frontend/next.config.js:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 70 | `NEXT-WORKSPACE-001` | [frontend/next.config.ts:1](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 71 | `REACT-016` | [frontend/src/app/beats/page.js:66](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L66) | - |
| 72 | `REACT-016` | [frontend/src/app/beats/page.js:76](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L76) | - |
| 73 | `REACT-016` | [frontend/src/app/beats/page.js:119](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L119) | - |
| 74 | `REACT-018` | [frontend/src/app/beats/page.js:66](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L66) | - |
| 75 | `REACT-018` | [frontend/src/app/beats/page.js:76](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L76) | - |
| 76 | `REACT-018` | [frontend/src/app/beats/page.js:119](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/frontend/src/app/beats/page.js#L119) | - |
| 77 | `SOCKETIO-001` | [backend/src/server.js:63](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/server.js#L63) | A condition decides whether socket.io#Server runs |
| 78 | `SOCKETIO-004` | [backend/src/server.js:32](https://github.com/ECH-ExcellenceCoachingHub/muzikax/blob/708a4d994fb498e2ca2ac511b4fa9e269948a113/backend/src/server.js#L32) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.0 | 0 | 651 | 6 | 0 |
| `express` | 4.22.1 | 0 | 0 | 0 | 279 |
| `mongoose` | 9.1.4 | 0 | 151 | 5 | 0 |
| `next` | 16.0.7 | 0 | 80 | 33 | 6 |
| `jsonwebtoken` | 9.0.3 | 0 | 41 | 14 | 25 |
| `axios` | 1.13.4, 1.13.6 | 0 | 37 | 6 | 23 |
| `@aws-sdk/client-s3` | 3.1004.0 | 0 | 7 | 11 | 3 |
| `helmet` | 8.1.0 | 0 | 0 | 0 | 14 |
| `multer` | 2.0.2 | 0 | 7 | 1 | 0 |
| `cors` | 2.8.5 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 2 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 2 | 0 |
| `redis` | 5.11.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.15 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **978** | **78** | **350** |

<details>
<summary>Results by rule (88 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 6 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 5 | 0 |
| [`AWS-S3-006`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/README.md#L68-L83) | 0 | 3 | 0 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 3 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 3 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 15 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 8 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 6 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 1 | 4 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 4 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 8 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 6 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 64 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 18 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 4 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 2 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 189 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 5 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 5 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 5 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 1 | 4 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 5 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 5 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 5 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 5 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 5 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 5 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 5 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 5 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 5 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 5 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 5 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 16 | 0 | 0 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 4 | 0 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 2 | 0 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 7 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 105 | 5 | 0 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 16 | 0 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 1 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 1 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 0 | 1 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 1 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 1 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 1 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 3 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 2 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 3 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 80 | 16 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 2 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 11 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 292 | 3 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 341 | 3 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.22.1 (rules cover 5.x), `helmet` 8.1.0 (rules cover 9.x), `redis` 5.11.0 (rules cover 6.x), `tailwindcss` 3.4.15 (rules cover 4.x).
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 53 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@capacitor/android`, `@capacitor/app`, `@capacitor/camera`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/device`, `@capacitor/haptics`, `@capacitor/ios`, `@capacitor/keyboard`, `@capacitor/push-notifications`, `@capacitor/share`, `@capacitor/splash-screen`, `@capacitor/status-bar`, `@google/generative-ai`, `@react-oauth/google`, `@sendgrid/mail`, `@tensorflow/tfjs`, `@types/express`, `@types/geoip-lite`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `@upstash/redis`, `autoprefixer`, `babel-plugin-react-compiler`, `baseline-browser-mapping`, `bcryptjs`, `clsx`, `dotenv`, `eslint`, `eslint-config-next`, `express-rate-limit`, `fluent-ffmpeg`, `form-data`, `framer-motion`, `geoip-lite`, `google-auth-library`, `morgan`, `next-pwa`, `node-cron`, `node-fetch`, `nodemon`, `postcss`, `react-icons`, `recharts`, `serverless-http`, `socket.io-client`, `tailwind-merge`, `to-ico`, `typescript`, `web-push`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ECH-ExcellenceCoachingHub/muzikax.git
cd muzikax
git checkout 708a4d994fb498e2ca2ac511b4fa9e269948a113
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
