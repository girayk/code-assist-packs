# QCCareerSchool-Org/www.winghill.com

The scan reported no problems. 72 of the 1,024 checks stayed open.

| | |
|---|---|
| Project | [QCCareerSchool-Org/www.winghill.com](https://github.com/QCCareerSchool-Org/www.winghill.com) |
| Commit | [`4096f95`](https://github.com/QCCareerSchool-Org/www.winghill.com/tree/4096f952c2847bed881da6b3cc29c95ccd127094) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 198 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,024 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 281 | The code follows the rule |
| Open | 72 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 671 | The rule does not concern this place or the installed version |
| **Total** | **1,024** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [QCCareerSchool-Org__www.winghill.com.csv](QCCareerSchool-Org__www.winghill.com.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 49 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 23 | It comes from other components or from a condition. |
| **Total** | **72** | |

<details>
<summary>All 72 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-011` | [src/lib/jwt.ts:20](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/lib/jwt.ts#L20) | Unresolved argument of jose#EncryptJWT |
| 2 | `NEXT-FETCH-001` | [src/app/(main)/contact-us/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/contact-us/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/(main)/learning-online/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/learning-online/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/(main)/online-writing-courses/creative-writing/course-outline/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/creative-writing/course-outline/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/(main)/online-writing-courses/memoir-writing/course-outline/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/memoir-writing/course-outline/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/(main)/online-writing-courses/novel-writing/course-outline/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/novel-writing/course-outline/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/(main)/online-writing-courses/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/(main)/online-writing-courses/romance-writing/course-outline/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/romance-writing/course-outline/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/(main)/online-writing-courses/writing-for-children/course-outline/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/writing-for-children/course-outline/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/(main)/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/(main)/welcome-to-the-school/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/welcome-to-the-school/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-IMAGE-001` | [src/app/(landing)/free-brochure/page.tsx:66](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28landing%29/free-brochure/page.tsx#L66) | Cannot verify next/image#default width, height |
| 14 | `NEXT-IMAGE-001` | [src/app/(main)/about/\_components/coreValuesSection/index.tsx:18](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/about/_components/coreValuesSection/index.tsx#L18) | Cannot verify next/image#default width, height |
| 15 | `NEXT-IMAGE-001` | [src/app/(main)/about/page.tsx:36](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/about/page.tsx#L36) | Cannot verify next/image#default width, height |
| 16 | `NEXT-IMAGE-001` | [src/app/(main)/about/page.tsx:49](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/about/page.tsx#L49) | Cannot verify next/image#default width, height |
| 17 | `NEXT-IMAGE-001` | [src/app/(main)/contact-us/page.tsx:31](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/contact-us/page.tsx#L31) | Cannot verify next/image#default width, height |
| 18 | `NEXT-IMAGE-001` | [src/app/(main)/contact-us/page.tsx:36](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/contact-us/page.tsx#L36) | Cannot verify next/image#default width, height |
| 19 | `NEXT-IMAGE-001` | [src/app/(main)/contact-us/page.tsx:42](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/contact-us/page.tsx#L42) | Cannot verify next/image#default width, height |
| 20 | `NEXT-IMAGE-001` | [src/app/(main)/contact-us/page.tsx:47](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/contact-us/page.tsx#L47) | Cannot verify next/image#default width, height |
| 21 | `NEXT-IMAGE-001` | [src/app/(main)/learning-online/stepSection.tsx:15](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/learning-online/stepSection.tsx#L15) | Cannot verify next/image#default width, height |
| 22 | `NEXT-IMAGE-001` | [src/app/(main)/online-writing-courses/\_components/guaranteeSection/index.tsx:20](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/_components/guaranteeSection/index.tsx#L20) | Cannot verify next/image#default width, height |
| 23 | `NEXT-IMAGE-001` | [src/app/(main)/online-writing-courses/business-communications/page.tsx:36](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/business-communications/page.tsx#L36) | Cannot verify next/image#default width, height |
| 24 | `NEXT-IMAGE-001` | [src/app/(main)/online-writing-courses/creative-writing/page.tsx:36](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/creative-writing/page.tsx#L36) | Cannot verify next/image#default width, height |
| 25 | `NEXT-IMAGE-001` | [src/app/(main)/online-writing-courses/memoir-writing/page.tsx:36](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/memoir-writing/page.tsx#L36) | Cannot verify next/image#default width, height |
| 26 | `NEXT-IMAGE-001` | [src/app/(main)/online-writing-courses/novel-writing/page.tsx:36](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/novel-writing/page.tsx#L36) | Cannot verify next/image#default width, height |
| 27 | `NEXT-IMAGE-001` | [src/app/(main)/online-writing-courses/page.tsx:41](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/page.tsx#L41) | Cannot verify next/image#default width, height |
| 28 | `NEXT-IMAGE-001` | [src/app/(main)/online-writing-courses/romance-writing/page.tsx:36](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/romance-writing/page.tsx#L36) | Cannot verify next/image#default width, height |
| 29 | `NEXT-IMAGE-001` | [src/app/(main)/online-writing-courses/screenwriting/page.tsx:36](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/screenwriting/page.tsx#L36) | Cannot verify next/image#default width, height |
| 30 | `NEXT-IMAGE-001` | [src/app/(main)/online-writing-courses/screenwriting/page.tsx:47](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/screenwriting/page.tsx#L47) | Cannot verify next/image#default width, height |
| 31 | `NEXT-IMAGE-001` | [src/app/(main)/online-writing-courses/writing-for-children/page.tsx:36](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/writing-for-children/page.tsx#L36) | Cannot verify next/image#default width, height |
| 32 | `NEXT-IMAGE-001` | [src/app/(main)/page.tsx:16](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/page.tsx#L16) | Cannot verify next/image#default width, height |
| 33 | `NEXT-IMAGE-001` | [src/app/(main)/page.tsx:38](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/page.tsx#L38) | Cannot verify next/image#default width, height |
| 34 | `NEXT-IMAGE-001` | [src/app/(main)/student-resources/page.tsx:40](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/student-resources/page.tsx#L40) | Cannot verify next/image#default width, height |
| 35 | `NEXT-IMAGE-001` | [src/app/(main)/student-resources/page.tsx:57](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/student-resources/page.tsx#L57) | Cannot verify next/image#default width, height |
| 36 | `NEXT-IMAGE-001` | [src/app/(main)/student-resources/page.tsx:62](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/student-resources/page.tsx#L62) | Cannot verify next/image#default width, height |
| 37 | `NEXT-IMAGE-001` | [src/app/(main)/student-resources/page.tsx:68](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/student-resources/page.tsx#L68) | Cannot verify next/image#default width, height |
| 38 | `NEXT-IMAGE-001` | [src/app/(main)/student-resources/page.tsx:84](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/student-resources/page.tsx#L84) | Cannot verify next/image#default width, height |
| 39 | `NEXT-IMAGE-001` | [src/app/(main)/thank-you/page.tsx:43](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/thank-you/page.tsx#L43) | Cannot verify next/image#default width, height |
| 40 | `NEXT-IMAGE-001` | [src/app/(main)/thank-you/page.tsx:48](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/thank-you/page.tsx#L48) | Cannot verify next/image#default width, height |
| 41 | `NEXT-IMAGE-001` | [src/app/(main)/thank-you/page.tsx:53](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/thank-you/page.tsx#L53) | Cannot verify next/image#default width, height |
| 42 | `NEXT-IMAGE-001` | [src/app/(main)/tutors/page.tsx:25](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/tutors/page.tsx#L25) | Cannot verify next/image#default width, height |
| 43 | `NEXT-IMAGE-001` | [src/app/(main)/tutors/page.tsx:47](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/tutors/page.tsx#L47) | Cannot verify next/image#default width, height |
| 44 | `NEXT-IMAGE-001` | [src/app/(main)/welcome-to-the-school/page.tsx:94](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/welcome-to-the-school/page.tsx#L94) | Cannot verify next/image#default width, height |
| 45 | `NEXT-IMAGE-001` | [src/components/courseOutline.tsx:22](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/courseOutline.tsx#L22) | Cannot verify next/image#default width, height |
| 46 | `NEXT-IMAGE-001` | [src/components/logo/index.tsx:10](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/logo/index.tsx#L10) | Cannot verify next/image#default width, height |
| 47 | `NEXT-IMAGE-001` | [src/components/promoSection/index.tsx:25](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/promoSection/index.tsx#L25) | Cannot verify next/image#default width, height |
| 48 | `NEXT-IMAGE-001` | [src/components/siteLayout/mainNav.tsx:37](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/siteLayout/mainNav.tsx#L37) | Cannot verify next/image#default width, height |
| 49 | `NEXT-IMAGE-001` | [src/components/supportSection/index.tsx:18](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/supportSection/index.tsx#L18) | Cannot verify next/image#default width, height |
| 50 | `NEXT-IMAGE-001` | [src/components/virtualCommunitySection/index.tsx:21](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/virtualCommunitySection/index.tsx#L21) | Cannot verify next/image#default width, height |
| 51 | `NEXT-IMAGE-001` | [src/components/virtualCommunitySection/index.tsx:23](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/virtualCommunitySection/index.tsx#L23) | Cannot verify next/image#default width, height |
| 52 | `NEXT-LINK-001` | [src/app/(landing)/header.tsx:29](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28landing%29/header.tsx#L29) | Cannot verify next/link#default href, as |
| 53 | `NEXT-LINK-001` | [src/app/(main)/online-writing-courses/page.tsx:40](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/page.tsx#L40) | Cannot verify next/link#default href, as |
| 54 | `NEXT-LINK-001` | [src/app/(main)/online-writing-courses/page.tsx:45](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/page.tsx#L45) | Cannot verify next/link#default href, as |
| 55 | `NEXT-LINK-001` | [src/components/getStartedSection/index.tsx:23](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/getStartedSection/index.tsx#L23) | Cannot verify next/link#default href, as |
| 56 | `NEXT-LINK-001` | [src/components/paymentPlanSection/full.tsx:31](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/paymentPlanSection/full.tsx#L31) | Cannot verify next/link#default href, as |
| 57 | `NEXT-LINK-001` | [src/components/paymentPlanSection/part.tsx:28](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/paymentPlanSection/part.tsx#L28) | Cannot verify next/link#default href, as |
| 58 | `NEXT-LINK-001` | [src/components/siteLayout/mainNav.tsx:52](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/components/siteLayout/mainNav.tsx#L52) | Cannot verify next/link#default href, as |
| 59 | `NEXT-RSC-001` | [src/app/(main)/contact-us/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/contact-us/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-RSC-001` | [src/app/(main)/learning-online/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/learning-online/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-RSC-001` | [src/app/(main)/online-writing-courses/creative-writing/course-outline/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/creative-writing/course-outline/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-RSC-001` | [src/app/(main)/online-writing-courses/memoir-writing/course-outline/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/memoir-writing/course-outline/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-RSC-001` | [src/app/(main)/online-writing-courses/novel-writing/course-outline/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/novel-writing/course-outline/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [src/app/(main)/online-writing-courses/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [src/app/(main)/online-writing-courses/romance-writing/course-outline/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/romance-writing/course-outline/page.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-RSC-001` | [src/app/(main)/online-writing-courses/writing-for-children/course-outline/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/online-writing-courses/writing-for-children/course-outline/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-RSC-001` | [src/app/(main)/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [src/app/(main)/welcome-to-the-school/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/welcome-to-the-school/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-SCRIPT-001` | [src/app/(main)/welcome-to-the-school/page.tsx:1](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/app/%28main%29/welcome-to-the-school/page.tsx#L1) | Unsupported view flow |
| 71 | `REACT-013` | [src/providers/screenSizeProvider.tsx:62](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/providers/screenSizeProvider.tsx#L62) | Unresolved argument of react#useSyncExternalStore |
| 72 | `REACT-014` | [src/providers/screenSizeProvider.tsx:62](https://github.com/QCCareerSchool-Org/www.winghill.com/blob/4096f952c2847bed881da6b3cc29c95ccd127094/src/providers/screenSizeProvider.tsx#L62) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.4 | 0 | 232 | 69 | 671 |
| `react` | 19.2.5 | 0 | 47 | 2 | 0 |
| `jose` | 6.2.3 | 0 | 2 | 1 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **281** | **72** | **671** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 272 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 26 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 272 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 60 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 19 | 11 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 26 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 39 | 2 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 39 | 7 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 30 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 86 | 11 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 30 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 1 | 27 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 22 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@testing-library/react`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 59 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@davewelsh79/use-intersection-observer`, `@emotion/react`, `@eslint/compat`, `@eslint/eslintrc`, `@eslint/js`, `@faker-js/faker`, `@fullhuman/postcss-purgecss`, `@getbrevo/brevo`, `@next/third-parties`, `@stylistic/eslint-plugin`, `@svgr/webpack`, `@swc/jest`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/big.js`, `@types/jest`, `@types/jest-axe`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/react-scroll`, `@types/uuid`, `@types/webpack`, `big.js`, `bootstrap`, `eslint`, `eslint-config-next`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-jest`, `generic-result-type`, `jest`, `jest-axe`, `jest-environment-jsdom`, `jiti`, `postcss-flexbugs-fixes`, `postcss-import`, `postcss-load-config`, `postcss-preset-env`, `qs`, `rc-slider`, `react-awesome-reveal`, `react-bootstrap`, `react-google-recaptcha-v3`, `react-icons`, `react-multi-carousel`, `react-phone-number-input`, `react-scroll`, `react-toastify`, `react-use-count-up`, `sass`, `schema-dts`, `server-only`, `typescript`, `typescript-eslint`, `use-window-listener`, `uuid`, `yet-another-react-lightbox`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/QCCareerSchool-Org/www.winghill.com.git
cd www.winghill.com
git checkout 4096f952c2847bed881da6b3cc29c95ccd127094
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
