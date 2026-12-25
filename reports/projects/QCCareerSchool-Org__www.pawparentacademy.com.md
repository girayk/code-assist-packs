# QCCareerSchool-Org/www.pawparentacademy.com

The scan reported no problems. 77 of the 990 checks stayed open.

| | |
|---|---|
| Project | [QCCareerSchool-Org/www.pawparentacademy.com](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com) |
| Commit | [`867cd3d`](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/tree/867cd3d52a621881c35c6ac9f9599527e3d09541) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 190 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 990 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 258 | The code follows the rule |
| Open | 77 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 655 | The rule does not concern this place or the installed version |
| **Total** | **990** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [QCCareerSchool-Org__www.pawparentacademy.com.csv](QCCareerSchool-Org__www.pawparentacademy.com.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 40 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 35 | It comes from other components or from a condition. |
| An export or result cannot be read | 1 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **77** | |

<details>
<summary>All 77 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-011` | [src/lib/jwt.ts:20](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/lib/jwt.ts#L20) | Unresolved argument of jose#EncryptJWT |
| 2 | `NEXT-FETCH-001` | [src/app/(main)/blog/\[slug\]/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/blog/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/(main)/courses/deshedding-mastery/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/deshedding-mastery/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/(main)/courses/how-to-groom-a-golden-retriever/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-golden-retriever/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/(main)/courses/how-to-groom-a-goldendoodle-wld/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-goldendoodle-wld/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/(main)/courses/how-to-groom-a-goldendoodle/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-goldendoodle/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/(main)/courses/how-to-groom-a-pug/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-pug/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/(main)/courses/how-to-groom-a-terrier/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-terrier/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/(main)/courses/how-to-groom-a-yorkie/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-yorkie/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/(main)/courses/nail-trims-made-easy/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/nail-trims-made-easy/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/(main)/courses/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/(main)/courses/paws-itive-grooming/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/paws-itive-grooming/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/(main)/courses/teddy-bear-cuts/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/teddy-bear-cuts/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/(main)/faq/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/faq/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [src/app/(main)/layout.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/layout.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [src/app/(main)/videos/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/videos/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [src/app/(main)/welcome-to-the-school/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/welcome-to-the-school/page.tsx#L1) | Unsupported view flow |
| 18 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-HANDLER-001` | [src/app/set-cookie/route.ts:9](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/set-cookie/route.ts#L9) | Unresolved result flow for POST |
| 20 | `NEXT-IMAGE-001` | [src/app/(landing)/\_components/header/index.tsx:14](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28landing%29/_components/header/index.tsx#L14) | Cannot verify next/image#default width, height |
| 21 | `NEXT-IMAGE-001` | [src/app/(landing)/nail-trims-made-easy/\_components/heroSection/index.tsx:21](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28landing%29/nail-trims-made-easy/_components/heroSection/index.tsx#L21) | Cannot verify next/image#default width, height |
| 22 | `NEXT-IMAGE-001` | [src/app/(main)/\_components/courseFinderSection/index.tsx:40](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/_components/courseFinderSection/index.tsx#L40) | Cannot verify next/image#default width, height |
| 23 | `NEXT-IMAGE-001` | [src/app/(main)/\_components/safetySection/index.tsx:29](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/_components/safetySection/index.tsx#L29) | Cannot verify next/image#default width, height |
| 24 | `NEXT-IMAGE-001` | [src/app/(main)/about/\_components/heroSection/index.tsx:22](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/about/_components/heroSection/index.tsx#L22) | Cannot verify next/image#default width, height |
| 25 | `NEXT-IMAGE-001` | [src/app/(main)/about/\_components/teamSection/index.tsx:11](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/about/_components/teamSection/index.tsx#L11) | Cannot verify next/image#default width, height |
| 26 | `NEXT-IMAGE-001` | [src/app/(main)/courses/\_components/fitChecklist/index.tsx:24](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/_components/fitChecklist/index.tsx#L24) | Cannot verify next/image#default width, height |
| 27 | `NEXT-IMAGE-001` | [src/app/(main)/courses/\_components/mascotSpotlight/index.tsx:33](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/_components/mascotSpotlight/index.tsx#L33) | Cannot verify next/image#default width, height |
| 28 | `NEXT-IMAGE-001` | [src/app/(main)/courses/\_components/mascotSpotlight/index.tsx:39](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/_components/mascotSpotlight/index.tsx#L39) | Cannot verify next/image#default width, height |
| 29 | `NEXT-IMAGE-001` | [src/app/(main)/courses/\_components/moneyBack/index.tsx:12](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/_components/moneyBack/index.tsx#L12) | Cannot verify next/image#default width, height |
| 30 | `NEXT-IMAGE-001` | [src/app/(main)/courses/how-to-groom-a-goldendoodle/\_wld/index.tsx:12](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-goldendoodle/_wld/index.tsx#L12) | Cannot verify next/image#default width, height |
| 31 | `NEXT-IMAGE-001` | [src/app/(main)/courses/how-to-groom-a-goldendoodle/\_wld/index.tsx:15](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-goldendoodle/_wld/index.tsx#L15) | Cannot verify next/image#default width, height |
| 32 | `NEXT-IMAGE-001` | [src/app/(main)/courses/professional-training/course.tsx:32](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/professional-training/course.tsx#L32) | Cannot verify next/image#default width, height |
| 33 | `NEXT-IMAGE-001` | [src/app/(main)/courses/professional-training/page.tsx:38](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/professional-training/page.tsx#L38) | Cannot verify next/image#default width, height |
| 34 | `NEXT-IMAGE-001` | [src/app/(main)/courses/professional-training/page.tsx:48](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/professional-training/page.tsx#L48) | Cannot verify next/image#default width, height |
| 35 | `NEXT-IMAGE-001` | [src/app/(main)/courses/professional-training/page.tsx:52](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/professional-training/page.tsx#L52) | Cannot verify next/image#default width, height |
| 36 | `NEXT-IMAGE-001` | [src/app/(main)/courses/professional-training/page.tsx:56](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/professional-training/page.tsx#L56) | Cannot verify next/image#default width, height |
| 37 | `NEXT-IMAGE-001` | [src/app/(main)/siteBanner.tsx:18](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/siteBanner.tsx#L18) | Cannot verify next/image#default width, height |
| 38 | `NEXT-IMAGE-001` | [src/app/(main)/welcome-to-the-school/page.tsx:117](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/welcome-to-the-school/page.tsx#L117) | Cannot verify next/image#default width, height |
| 39 | `NEXT-IMAGE-001` | [src/app/not-found.tsx:14](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/not-found.tsx#L14) | Cannot verify next/image#default width, height |
| 40 | `NEXT-IMAGE-001` | [src/components/courseFeature/index.tsx:26](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/courseFeature/index.tsx#L26) | Cannot verify next/image#default width, height |
| 41 | `NEXT-IMAGE-001` | [src/components/footer/index.tsx:16](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/footer/index.tsx#L16) | Cannot verify next/image#default width, height |
| 42 | `NEXT-IMAGE-001` | [src/components/mentorSpotlightSection/index.tsx:27](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/mentorSpotlightSection/index.tsx#L27) | Cannot verify next/image#default width, height |
| 43 | `NEXT-IMAGE-001` | [src/components/navbar/index.tsx:53](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/navbar/index.tsx#L53) | Cannot verify next/image#default width, height |
| 44 | `NEXT-IMAGE-001` | [src/components/statsSection/index.tsx:18](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/statsSection/index.tsx#L18) | Cannot verify next/image#default width, height |
| 45 | `NEXT-IMAGE-001` | [src/components/statsSection/index.tsx:26](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/statsSection/index.tsx#L26) | Cannot verify next/image#default width, height |
| 46 | `NEXT-IMAGE-001` | [src/components/testimonialsSection/carousel.tsx:72](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/testimonialsSection/carousel.tsx#L72) | Cannot verify next/image#default width, height |
| 47 | `NEXT-IMAGE-001` | [src/components/valueProps/index.tsx:13](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/valueProps/index.tsx#L13) | Cannot verify next/image#default width, height |
| 48 | `NEXT-ISR-001` | [src/app/set-cookie/route.ts:9](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/set-cookie/route.ts#L9) | Unresolved invocation target |
| 49 | `NEXT-LINK-001` | [src/app/(main)/courses/\_components/finalCTA/index.tsx:34](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/_components/finalCTA/index.tsx#L34) | Cannot verify next/link#default href, as |
| 50 | `NEXT-LINK-001` | [src/app/(main)/courses/\_components/hero/index.tsx:35](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/_components/hero/index.tsx#L35) | Cannot verify next/link#default href, as |
| 51 | `NEXT-LINK-001` | [src/app/(main)/courses/\_components/overview/index.tsx:38](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/_components/overview/index.tsx#L38) | Cannot verify next/link#default href, as |
| 52 | `NEXT-LINK-001` | [src/app/(main)/videos/page.tsx:18](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/videos/page.tsx#L18) | Cannot verify next/link#default href, as |
| 53 | `NEXT-LINK-001` | [src/components/courseFeature/index.tsx:42](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/courseFeature/index.tsx#L42) | Cannot verify next/link#default href, as |
| 54 | `NEXT-LINK-001` | [src/components/courseFeature/index.tsx:43](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/courseFeature/index.tsx#L43) | Cannot verify next/link#default href, as |
| 55 | `NEXT-LINK-001` | [src/components/footer/index.tsx:32](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/footer/index.tsx#L32) | Cannot verify next/link#default href, as |
| 56 | `NEXT-LINK-001` | [src/components/navbar/index.tsx:70](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/navbar/index.tsx#L70) | Cannot verify next/link#default href, as |
| 57 | `NEXT-LINK-001` | [src/components/navbar/index.tsx:85](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/components/navbar/index.tsx#L85) | Cannot verify next/link#default href, as |
| 58 | `NEXT-RSC-001` | [src/app/(main)/blog/\[slug\]/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/blog/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-RSC-001` | [src/app/(main)/courses/deshedding-mastery/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/deshedding-mastery/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-RSC-001` | [src/app/(main)/courses/how-to-groom-a-golden-retriever/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-golden-retriever/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-RSC-001` | [src/app/(main)/courses/how-to-groom-a-goldendoodle-wld/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-goldendoodle-wld/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-RSC-001` | [src/app/(main)/courses/how-to-groom-a-goldendoodle/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-goldendoodle/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-RSC-001` | [src/app/(main)/courses/how-to-groom-a-pug/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-pug/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [src/app/(main)/courses/how-to-groom-a-terrier/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-terrier/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [src/app/(main)/courses/how-to-groom-a-yorkie/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/how-to-groom-a-yorkie/page.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-RSC-001` | [src/app/(main)/courses/nail-trims-made-easy/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/nail-trims-made-easy/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-RSC-001` | [src/app/(main)/courses/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [src/app/(main)/courses/paws-itive-grooming/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/paws-itive-grooming/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-RSC-001` | [src/app/(main)/courses/teddy-bear-cuts/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/teddy-bear-cuts/page.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-RSC-001` | [src/app/(main)/faq/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/faq/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-RSC-001` | [src/app/(main)/layout.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/layout.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-RSC-001` | [src/app/(main)/videos/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/videos/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NEXT-RSC-001` | [src/app/(main)/welcome-to-the-school/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/welcome-to-the-school/page.tsx#L1) | Unsupported view flow |
| 74 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-SCRIPT-001` | [src/app/(main)/welcome-to-the-school/page.tsx:1](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/welcome-to-the-school/page.tsx#L1) | Unsupported view flow |
| 76 | `REACT-013` | [src/hooks/useWindowListener.ts:44](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/hooks/useWindowListener.ts#L44) | Unresolved argument of react#useSyncExternalStore |
| 77 | `REACT-DOM-003` | [src/app/(main)/courses/\_components/videoCTA/index.tsx:62](https://github.com/QCCareerSchool-Org/www.pawparentacademy.com/blob/867cd3d52a621881c35c6ac9f9599527e3d09541/src/app/%28main%29/courses/_components/videoCTA/index.tsx#L62) | Unresolved argument of react-dom#createPortal |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.2 | 0 | 218 | 74 | 655 |
| `react` | 19.3.1 | 0 | 38 | 1 | 0 |
| `jose` | 6.2.12 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 1 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **258** | **77** | **655** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 264 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 26 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 264 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 58 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 12 | 17 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 23 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 28 | 4 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 1 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 19 | 9 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 29 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 104 | 17 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 30 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 1 | 26 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 11 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 15 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@testing-library/react` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/compat`, `@eslint/eslintrc`, `@eslint/js`, `@faker-js/faker`, `@fullhuman/postcss-purgecss`, `@getbrevo/brevo`, `@next/third-parties`, `@stylistic/eslint-plugin`, `@svgr/webpack`, `@swc/jest`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/big.js`, `@types/bootstrap`, `@types/jest`, `@types/jest-axe`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/webpack`, `babel-plugin-react-compiler`, `baseline-browser-mapping`, `big.js`, `bootstrap`, `eslint`, `eslint-config-next`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-jest`, `generic-result-type`, `jest`, `jest-axe`, `jest-environment-jsdom`, `jiti`, `postcss-flexbugs-fixes`, `postcss-import`, `postcss-load-config`, `postcss-preset-env`, `qs`, `react-bootstrap`, `react-google-recaptcha-v3`, `react-icons`, `react-toastify`, `sass`, `schema-dts`, `typescript`, `typescript-eslint`, `use-window-listener`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/QCCareerSchool-Org/www.pawparentacademy.com.git
cd www.pawparentacademy.com
git checkout 867cd3d52a621881c35c6ac9f9599527e3d09541
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
