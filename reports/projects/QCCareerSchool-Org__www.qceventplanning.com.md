# QCCareerSchool-Org/www.qceventplanning.com

The scan reported no problems. 118 of the 2,121 checks stayed open.

| | |
|---|---|
| Project | [QCCareerSchool-Org/www.qceventplanning.com](https://github.com/QCCareerSchool-Org/www.qceventplanning.com) |
| Commit | [`b504012`](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/tree/b504012906a7c8ebb3f82370737dc34be46da15b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 417 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,121 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 669 | The code follows the rule |
| Open | 118 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,334 | The rule does not concern this place or the installed version |
| **Total** | **2,121** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [QCCareerSchool-Org__www.qceventplanning.com.csv](QCCareerSchool-Org__www.qceventplanning.com.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 89 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 25 | It comes from other components or from a condition. |
| An export or result cannot be read | 2 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **118** | |

<details>
<summary>All 118 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `JOSE-011` | [src/lib/jwt.ts:20](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/lib/jwt.ts#L20) | Unresolved argument of jose#EncryptJWT |
| 2 | `NEXT-FETCH-001` | [src/app/(landing)/bogo-offer/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/bogo-offer/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/(main)/about-qc/meet-the-team/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/about-qc/meet-the-team/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/(main)/awards/\[submissionId\]/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/awards/%5BsubmissionId%5D/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/(main)/layout.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/layout.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/(main)/online-event-courses/all-access-program/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/all-access-program/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/(main)/online-event-courses/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/(main)/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/(main)/tutors/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/tutors/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/(main)/videos/\[slug\]/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/videos/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/(main)/videos/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/videos/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/(main)/welcome-to-the-school/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/welcome-to-the-school/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-HANDLER-001` | [src/app/feeds/google-ads/education.csv/route.ts:7](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/feeds/google-ads/education.csv/route.ts#L7) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/set-cookie/route.ts:9](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/set-cookie/route.ts#L9) | Unresolved result flow for POST |
| 16 | `NEXT-IMAGE-001` | [src/app/(landing)/(thank-you)/\_components/featuredCourseCard/index.tsx:25](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/%28thank-you%29/_components/featuredCourseCard/index.tsx#L25) | Cannot verify next/image#default width, height |
| 17 | `NEXT-IMAGE-001` | [src/app/(landing)/(thank-you)/thank-you-free-masterclass/video.tsx:22](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/%28thank-you%29/thank-you-free-masterclass/video.tsx#L22) | Cannot verify next/image#default width, height |
| 18 | `NEXT-IMAGE-001` | [src/app/(landing)/floral-design-overview/page.tsx:66](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/floral-design-overview/page.tsx#L66) | Cannot verify next/image#default width, height |
| 19 | `NEXT-IMAGE-001` | [src/app/(landing)/floral-design-overview/page.tsx:69](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/floral-design-overview/page.tsx#L69) | Cannot verify next/image#default width, height |
| 20 | `NEXT-IMAGE-001` | [src/app/(landing)/floral-design-overview/page.tsx:95](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/floral-design-overview/page.tsx#L95) | Cannot verify next/image#default width, height |
| 21 | `NEXT-IMAGE-001` | [src/app/(landing)/floral-design-overview/page.tsx:123](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/floral-design-overview/page.tsx#L123) | Cannot verify next/image#default width, height |
| 22 | `NEXT-IMAGE-001` | [src/app/(landing)/floral-design-overview/page.tsx:145](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/floral-design-overview/page.tsx#L145) | Cannot verify next/image#default width, height |
| 23 | `NEXT-IMAGE-001` | [src/app/(landing)/free-event-planning-webinar/\_sections/AboutQCSection/index.tsx:17](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/free-event-planning-webinar/_sections/AboutQCSection/index.tsx#L17) | Cannot verify next/image#default width, height |
| 24 | `NEXT-IMAGE-001` | [src/app/(landing)/free-event-planning-webinar/\_sections/MeetInstructorSection/index.tsx:20](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/free-event-planning-webinar/_sections/MeetInstructorSection/index.tsx#L20) | Cannot verify next/image#default width, height |
| 25 | `NEXT-IMAGE-001` | [src/app/(landing)/free-event-planning-webinar/\_sections/WhatYoullLearnSection/index.tsx:22](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/free-event-planning-webinar/_sections/WhatYoullLearnSection/index.tsx#L22) | Cannot verify next/image#default width, height |
| 26 | `NEXT-IMAGE-001` | [src/app/(landing)/free-event-planning-webinar/thank-you/page.tsx:80](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/free-event-planning-webinar/thank-you/page.tsx#L80) | Cannot verify next/image#default width, height |
| 27 | `NEXT-IMAGE-001` | [src/app/(landing)/free-floral-design-course-catalog/page.tsx:140](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/free-floral-design-course-catalog/page.tsx#L140) | Cannot verify next/image#default width, height |
| 28 | `NEXT-IMAGE-001` | [src/app/(landing)/free-masterclass/page.tsx:102](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/free-masterclass/page.tsx#L102) | Cannot verify next/image#default width, height |
| 29 | `NEXT-IMAGE-001` | [src/app/(landing)/free-masterclass/page.tsx:187](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/free-masterclass/page.tsx#L187) | Cannot verify next/image#default width, height |
| 30 | `NEXT-IMAGE-001` | [src/app/(landing)/qc-event-and-wedding-planner-rlsa/page.tsx:95](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/qc-event-and-wedding-planner-rlsa/page.tsx#L95) | Cannot verify next/image#default width, height |
| 31 | `NEXT-IMAGE-001` | [src/app/(landing)/qc-event-and-wedding-planner-rlsa/page.tsx:145](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/qc-event-and-wedding-planner-rlsa/page.tsx#L145) | Cannot verify next/image#default width, height |
| 32 | `NEXT-IMAGE-001` | [src/app/(main)/about-qc/page.tsx:29](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/about-qc/page.tsx#L29) | Cannot verify next/image#default width, height |
| 33 | `NEXT-IMAGE-001` | [src/app/(main)/awards/\[submissionId\]/page.tsx:74](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/awards/%5BsubmissionId%5D/page.tsx#L74) | Cannot verify next/image#default width, height |
| 34 | `NEXT-IMAGE-001` | [src/app/(main)/canadian-tax-credits/page.tsx:145](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/canadian-tax-credits/page.tsx#L145) | Cannot verify next/image#default width, height |
| 35 | `NEXT-IMAGE-001` | [src/app/(main)/how-it-works/\_components/responsibilitiesSection/index.tsx:28](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/how-it-works/_components/responsibilitiesSection/index.tsx#L28) | Cannot verify next/image#default width, height |
| 36 | `NEXT-IMAGE-001` | [src/app/(main)/how-it-works/\_components/traitsSection/index.tsx:14](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/how-it-works/_components/traitsSection/index.tsx#L14) | Cannot verify next/image#default width, height |
| 37 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/accelerate-your-business/page.tsx:66](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/accelerate-your-business/page.tsx#L66) | Cannot verify next/image#default width, height |
| 38 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/accelerate-your-business/page.tsx:98](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/accelerate-your-business/page.tsx#L98) | Cannot verify next/image#default width, height |
| 39 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/all-access-program/\_components/successStories/certSlide.tsx:12](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/all-access-program/_components/successStories/certSlide.tsx#L12) | Cannot verify next/image#default width, height |
| 40 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/corporate-event-planning/page.tsx:71](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/corporate-event-planning/page.tsx#L71) | Cannot verify next/image#default width, height |
| 41 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/corporate-event-planning/page.tsx:93](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/corporate-event-planning/page.tsx#L93) | Cannot verify next/image#default width, height |
| 42 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/corporate-event-planning/page.tsx:115](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/corporate-event-planning/page.tsx#L115) | Cannot verify next/image#default width, height |
| 43 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/destination-wedding-planning/page.tsx:71](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/destination-wedding-planning/page.tsx#L71) | Cannot verify next/image#default width, height |
| 44 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/destination-wedding-planning/page.tsx:93](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/destination-wedding-planning/page.tsx#L93) | Cannot verify next/image#default width, height |
| 45 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/event-and-wedding-planning/page.tsx:100](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/event-and-wedding-planning/page.tsx#L100) | Cannot verify next/image#default width, height |
| 46 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/event-decor/page.tsx:71](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/event-decor/page.tsx#L71) | Cannot verify next/image#default width, height |
| 47 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/event-decor/page.tsx:92](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/event-decor/page.tsx#L92) | Cannot verify next/image#default width, height |
| 48 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/event-planning/page.tsx:70](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/event-planning/page.tsx#L70) | Cannot verify next/image#default width, height |
| 49 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/event-planning/page.tsx:92](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/event-planning/page.tsx#L92) | Cannot verify next/image#default width, height |
| 50 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/festivals-and-live-events/page.tsx:72](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/festivals-and-live-events/page.tsx#L72) | Cannot verify next/image#default width, height |
| 51 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/festivals-and-live-events/page.tsx:94](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/festivals-and-live-events/page.tsx#L94) | Cannot verify next/image#default width, height |
| 52 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/festivals-and-live-events/page.tsx:115](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/festivals-and-live-events/page.tsx#L115) | Cannot verify next/image#default width, height |
| 53 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/floral-design/page.tsx:77](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/floral-design/page.tsx#L77) | Cannot verify next/image#default width, height |
| 54 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/floral-design/page.tsx:99](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/floral-design/page.tsx#L99) | Cannot verify next/image#default width, height |
| 55 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/floral-design/page.tsx:121](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/floral-design/page.tsx#L121) | Cannot verify next/image#default width, height |
| 56 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/luxury-wedding-and-event-planning/page.tsx:71](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/luxury-wedding-and-event-planning/page.tsx#L71) | Cannot verify next/image#default width, height |
| 57 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/luxury-wedding-and-event-planning/page.tsx:92](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/luxury-wedding-and-event-planning/page.tsx#L92) | Cannot verify next/image#default width, height |
| 58 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/promotional-event-planning/page.tsx:72](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/promotional-event-planning/page.tsx#L72) | Cannot verify next/image#default width, height |
| 59 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/promotional-event-planning/page.tsx:94](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/promotional-event-planning/page.tsx#L94) | Cannot verify next/image#default width, height |
| 60 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/promotional-event-planning/page.tsx:116](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/promotional-event-planning/page.tsx#L116) | Cannot verify next/image#default width, height |
| 61 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/wedding-planning/page.tsx:73](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/wedding-planning/page.tsx#L73) | Cannot verify next/image#default width, height |
| 62 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/wedding-planning/page.tsx:95](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/wedding-planning/page.tsx#L95) | Cannot verify next/image#default width, height |
| 63 | `NEXT-IMAGE-001` | [src/app/(main)/online-event-courses/wedding-planning/page.tsx:117](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/wedding-planning/page.tsx#L117) | Cannot verify next/image#default width, height |
| 64 | `NEXT-IMAGE-001` | [src/app/(main)/page.tsx:85](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/page.tsx#L85) | Cannot verify next/image#default width, height |
| 65 | `NEXT-IMAGE-001` | [src/app/(main)/tutors/blurb.tsx:21](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/tutors/blurb.tsx#L21) | Cannot verify next/image#default width, height |
| 66 | `NEXT-IMAGE-001` | [src/app/(main)/welcome-to-the-school/page.tsx:131](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/welcome-to-the-school/page.tsx#L131) | Cannot verify next/image#default width, height |
| 67 | `NEXT-IMAGE-001` | [src/components/candice/index.tsx:13](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/candice/index.tsx#L13) | Cannot verify next/image#default width, height |
| 68 | `NEXT-IMAGE-001` | [src/components/courseCard/index.tsx:45](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/courseCard/index.tsx#L45) | Cannot verify next/image#default width, height |
| 69 | `NEXT-IMAGE-001` | [src/components/courseGlanceSection/index.tsx:53](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/courseGlanceSection/index.tsx#L53) | Cannot verify next/image#default width, height |
| 70 | `NEXT-IMAGE-001` | [src/components/courseOutline.tsx:21](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/courseOutline.tsx#L21) | Cannot verify next/image#default width, height |
| 71 | `NEXT-IMAGE-001` | [src/components/hero/index.tsx:15](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/hero/index.tsx#L15) | Cannot verify next/image#default width, height |
| 72 | `NEXT-IMAGE-001` | [src/components/howYoullLearnSection/index.tsx:21](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/howYoullLearnSection/index.tsx#L21) | Cannot verify next/image#default width, height |
| 73 | `NEXT-IMAGE-001` | [src/components/perksSection/index.tsx:23](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/perksSection/index.tsx#L23) | Cannot verify next/image#default width, height |
| 74 | `NEXT-IMAGE-001` | [src/components/perksSection/index.tsx:30](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/perksSection/index.tsx#L30) | Cannot verify next/image#default width, height |
| 75 | `NEXT-IMAGE-001` | [src/components/perksSection/index.tsx:37](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/perksSection/index.tsx#L37) | Cannot verify next/image#default width, height |
| 76 | `NEXT-IMAGE-001` | [src/components/perksSection/index.tsx:44](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/perksSection/index.tsx#L44) | Cannot verify next/image#default width, height |
| 77 | `NEXT-IMAGE-001` | [src/components/promoSection/index.tsx:25](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/promoSection/index.tsx#L25) | Cannot verify next/image#default width, height |
| 78 | `NEXT-IMAGE-001` | [src/components/promos/blackFriday2025/index.tsx:20](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/promos/blackFriday2025/index.tsx#L20) | Cannot verify next/image#default width, height |
| 79 | `NEXT-IMAGE-001` | [src/components/promos/cyberWeek2025/index.tsx:22](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/promos/cyberWeek2025/index.tsx#L22) | Cannot verify next/image#default width, height |
| 80 | `NEXT-IMAGE-001` | [src/components/promos/endOfYear2025/index.tsx:14](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/promos/endOfYear2025/index.tsx#L14) | Cannot verify next/image#default width, height |
| 81 | `NEXT-IMAGE-001` | [src/components/promos/freeSpecialty100/index.tsx:23](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/promos/freeSpecialty100/index.tsx#L23) | Cannot verify next/image#default width, height |
| 82 | `NEXT-IMAGE-001` | [src/components/promos/halloween2025/index.tsx:15](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/promos/halloween2025/index.tsx#L15) | Cannot verify next/image#default width, height |
| 83 | `NEXT-IMAGE-001` | [src/components/promos/newYear2026/index.tsx:24](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/promos/newYear2026/index.tsx#L24) | Cannot verify next/image#default width, height |
| 84 | `NEXT-IMAGE-001` | [src/components/promos/twoFreeSpecialty/index.tsx:15](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/promos/twoFreeSpecialty/index.tsx#L15) | Cannot verify next/image#default width, height |
| 85 | `NEXT-IMAGE-001` | [src/components/safPartnerSection/index.tsx:15](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/safPartnerSection/index.tsx#L15) | Cannot verify next/image#default width, height |
| 86 | `NEXT-IMAGE-001` | [src/components/showcase/index.tsx:35](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/showcase/index.tsx#L35) | Cannot verify next/image#default width, height |
| 87 | `NEXT-IMAGE-001` | [src/components/showcase/portfolio.tsx:34](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/showcase/portfolio.tsx#L34) | Cannot verify next/image#default width, height |
| 88 | `NEXT-IMAGE-001` | [src/components/supportSection/index.tsx:19](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/supportSection/index.tsx#L19) | Cannot verify next/image#default width, height |
| 89 | `NEXT-IMAGE-001` | [src/components/virtualCommunitySection/index.tsx:21](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/virtualCommunitySection/index.tsx#L21) | Cannot verify next/image#default width, height |
| 90 | `NEXT-IMAGE-001` | [src/components/virtualCommunitySection/index.tsx:23](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/virtualCommunitySection/index.tsx#L23) | Cannot verify next/image#default width, height |
| 91 | `NEXT-ISR-001` | [src/app/feeds/google-ads/education.csv/route.ts:7](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/feeds/google-ads/education.csv/route.ts#L7) | Unresolved invocation target |
| 92 | `NEXT-ISR-001` | [src/app/set-cookie/route.ts:9](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/set-cookie/route.ts#L9) | Unresolved invocation target |
| 93 | `NEXT-LINK-001` | [src/app/(landing)/(thank-you)/\_components/featuredCourseCard/index.tsx:47](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/%28thank-you%29/_components/featuredCourseCard/index.tsx#L47) | Cannot verify next/link#default href, as |
| 94 | `NEXT-LINK-001` | [src/app/(landing)/bottomSection.tsx:20](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/bottomSection.tsx#L20) | Cannot verify next/link#default href, as |
| 95 | `NEXT-LINK-001` | [src/app/(landing)/header.tsx:34](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/header.tsx#L34) | Cannot verify next/link#default href, as |
| 96 | `NEXT-LINK-001` | [src/app/(main)/videos/page.tsx:18](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/videos/page.tsx#L18) | Cannot verify next/link#default href, as |
| 97 | `NEXT-LINK-001` | [src/components/aap/main.tsx:49](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/aap/main.tsx#L49) | Cannot verify next/link#default href, as |
| 98 | `NEXT-LINK-001` | [src/components/courseCard/index.tsx:31](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/courseCard/index.tsx#L31) | Cannot verify next/link#default href, as |
| 99 | `NEXT-LINK-001` | [src/components/courseCard/selectItemLink.tsx:21](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/courseCard/selectItemLink.tsx#L21) | Cannot verify next/link#default href, as |
| 100 | `NEXT-LINK-001` | [src/components/getStartedSection/index.tsx:31](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/getStartedSection/index.tsx#L31) | Cannot verify next/link#default href, as |
| 101 | `NEXT-LINK-001` | [src/components/paymentPlanSection/full.tsx:32](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/paymentPlanSection/full.tsx#L32) | Cannot verify next/link#default href, as |
| 102 | `NEXT-LINK-001` | [src/components/paymentPlanSection/part.tsx:28](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/paymentPlanSection/part.tsx#L28) | Cannot verify next/link#default href, as |
| 103 | `NEXT-LINK-001` | [src/components/stageBox/index.tsx:31](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/components/stageBox/index.tsx#L31) | Cannot verify next/link#default href, as |
| 104 | `NEXT-RSC-001` | [src/app/(landing)/bogo-offer/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28landing%29/bogo-offer/page.tsx#L1) | Unresolved nested view calls |
| 105 | `NEXT-RSC-001` | [src/app/(main)/about-qc/meet-the-team/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/about-qc/meet-the-team/page.tsx#L1) | Unresolved nested view calls |
| 106 | `NEXT-RSC-001` | [src/app/(main)/awards/\[submissionId\]/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/awards/%5BsubmissionId%5D/page.tsx#L1) | Unresolved nested view calls |
| 107 | `NEXT-RSC-001` | [src/app/(main)/layout.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/layout.tsx#L1) | Unresolved nested view calls |
| 108 | `NEXT-RSC-001` | [src/app/(main)/online-event-courses/all-access-program/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/all-access-program/page.tsx#L1) | Unresolved nested view calls |
| 109 | `NEXT-RSC-001` | [src/app/(main)/online-event-courses/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/online-event-courses/page.tsx#L1) | Unresolved nested view calls |
| 110 | `NEXT-RSC-001` | [src/app/(main)/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/page.tsx#L1) | Unresolved nested view calls |
| 111 | `NEXT-RSC-001` | [src/app/(main)/tutors/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/tutors/page.tsx#L1) | Unresolved nested view calls |
| 112 | `NEXT-RSC-001` | [src/app/(main)/videos/\[slug\]/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/videos/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 113 | `NEXT-RSC-001` | [src/app/(main)/videos/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/videos/page.tsx#L1) | Unresolved nested view calls |
| 114 | `NEXT-RSC-001` | [src/app/(main)/welcome-to-the-school/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/welcome-to-the-school/page.tsx#L1) | Unresolved nested view calls |
| 115 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 116 | `NEXT-SCRIPT-001` | [src/app/(main)/welcome-to-the-school/page.tsx:1](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/app/%28main%29/welcome-to-the-school/page.tsx#L1) | Unsupported view flow |
| 117 | `REACT-013` | [src/providers/screenSizeProvider.tsx:62](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/providers/screenSizeProvider.tsx#L62) | Unresolved argument of react#useSyncExternalStore |
| 118 | `REACT-014` | [src/providers/screenSizeProvider.tsx:62](https://github.com/QCCareerSchool-Org/www.qceventplanning.com/blob/b504012906a7c8ebb3f82370737dc34be46da15b/src/providers/screenSizeProvider.tsx#L62) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 0 | 555 | 115 | 1,326 |
| `react` | 19.3.1 | 0 | 84 | 2 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 27 | 0 | 8 |
| `jose` | 6.2.15 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **669** | **118** | **1,334** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 1 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 547 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 50 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 547 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 104 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 40 | 12 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 46 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 75 | 13 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 117 | 11 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 52 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 243 | 12 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 54 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 50 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 25 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 37 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 8 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 8 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 8 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 59 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@davewelsh79/use-intersection-observer`, `@emotion/react`, `@eslint/compat`, `@eslint/js`, `@faker-js/faker`, `@fullhuman/postcss-purgecss`, `@getbrevo/brevo`, `@stylistic/eslint-plugin`, `@svgr/webpack`, `@swc/jest`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/big.js`, `@types/jest`, `@types/jest-axe`, `@types/node`, `@types/qs`, `@types/react`, `@types/react-dom`, `@types/react-modal`, `@types/react-scroll`, `@types/uuid`, `@types/webpack`, `babel-plugin-react-compiler`, `big.js`, `bootstrap`, `eslint`, `eslint-config-next`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-jest`, `generic-result-type`, `jest`, `jest-axe`, `jest-environment-jsdom`, `jiti`, `libphonenumber-js`, `lottie-react`, `postcss-flexbugs-fixes`, `postcss-import`, `postcss-load-config`, `postcss-preset-env`, `qs`, `react-awesome-reveal`, `react-bootstrap`, `react-google-recaptcha-v3`, `react-icons`, `react-multi-carousel`, `react-phone-number-input`, `react-scroll`, `react-toastify`, `react-use-count-up`, `sass`, `schema-dts`, `server-only`, `typescript`, `typescript-eslint`, `use-window-listener`, `uuid`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/QCCareerSchool-Org/www.qceventplanning.com.git
cd www.qceventplanning.com
git checkout b504012906a7c8ebb3f82370737dc34be46da15b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
