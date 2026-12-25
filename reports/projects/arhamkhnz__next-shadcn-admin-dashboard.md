# arhamkhnz/next-shadcn-admin-dashboard

The scan reported no problems. 81 of the 2,473 checks stayed open.

| | |
|---|---|
| Project | [arhamkhnz/next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard) |
| Commit | [`3ec8ae6`](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/3ec8ae6351bc60007d165209ce38563c4be0d804) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 362 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,473 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 580 | The code follows the rule |
| Open | 81 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,812 | The rule does not concern this place or the installed version |
| **Total** | **2,473** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [arhamkhnz__next-shadcn-admin-dashboard.csv](arhamkhnz__next-shadcn-admin-dashboard.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 59 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 16 | It comes from other components or from a condition. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **81** | |

<details>
<summary>All 81 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/app/(main)/dashboard/(legacy)/finance-v1/\_components/card-overview.tsx:21](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/finance-v1/_components/card-overview.tsx#L21) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/app/(main)/dashboard/(legacy)/finance-v1/\_components/card-overview.tsx:28](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/finance-v1/_components/card-overview.tsx#L28) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/app/(main)/dashboard/(legacy)/finance-v1/\_components/card-overview.tsx:35](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/finance-v1/_components/card-overview.tsx#L35) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/app/(main)/dashboard/(legacy)/finance-v1/\_components/card-overview.tsx:42](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/finance-v1/_components/card-overview.tsx#L42) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [src/app/(main)/dashboard/academy/\_components/upcoming-events.tsx:60](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/academy/_components/upcoming-events.tsx#L60) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [src/app/(main)/dashboard/academy/\_components/upcoming-events.tsx:62](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/academy/_components/upcoming-events.tsx#L62) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [src/app/(main)/dashboard/default/\_components/recent-customers-table/columns.tsx:138](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/default/_components/recent-customers-table/columns.tsx#L138) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [src/app/(main)/dashboard/default/\_components/recent-customers-table/columns.tsx:139](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/default/_components/recent-customers-table/columns.tsx#L139) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-008` | [src/app/(main)/dashboard/ecommerce/\_components/kpi-strip.tsx:81](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/ecommerce/_components/kpi-strip.tsx#L81) | Unresolved argument of date-fns#format |
| 10 | `DATEFNS-008` | [src/app/(main)/dashboard/ecommerce/\_components/kpi-strip.tsx:81](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/ecommerce/_components/kpi-strip.tsx#L81) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [src/app/(main)/dashboard/ecommerce/\_components/kpi-strip.tsx:81](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/ecommerce/_components/kpi-strip.tsx#L81) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [src/app/(main)/dashboard/ecommerce/\_components/kpi-strip.tsx:81](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/ecommerce/_components/kpi-strip.tsx#L81) | Unresolved argument of date-fns#format |
| 13 | `DATEFNS-008` | [src/app/(main)/dashboard/invoice/\_components/invoice-details.tsx:85](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/invoice/_components/invoice-details.tsx#L85) | A condition decides whether date-fns#format runs |
| 14 | `DATEFNS-008` | [src/app/(main)/dashboard/patient-monitoring/page.tsx:35](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/patient-monitoring/page.tsx#L35) | Unresolved argument of date-fns#format |
| 15 | `DATEFNS-008` | [src/app/(main)/dashboard/patient-monitoring/page.tsx:35](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/patient-monitoring/page.tsx#L35) | Unresolved argument of date-fns#format |
| 16 | `DATEFNS-008` | [src/app/(main)/dashboard/productivity/\_components/projects-section.tsx:18](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/productivity/_components/projects-section.tsx#L18) | Unresolved argument of date-fns#format |
| 17 | `DATEFNS-008` | [src/app/(main)/dashboard/productivity/\_components/projects-section.tsx:26](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/productivity/_components/projects-section.tsx#L26) | Unresolved argument of date-fns#format |
| 18 | `DATEFNS-008` | [src/app/(main)/dashboard/productivity/\_components/projects-section.tsx:34](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/productivity/_components/projects-section.tsx#L34) | Unresolved argument of date-fns#format |
| 19 | `DATEFNS-008` | [src/app/(main)/dashboard/productivity/\_components/recent-notes-card.tsx:17](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/productivity/_components/recent-notes-card.tsx#L17) | Unresolved argument of date-fns#format |
| 20 | `DATEFNS-008` | [src/app/(main)/mail/\_components/mail-view.tsx:170](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/mail/_components/mail-view.tsx#L170) | A condition decides whether date-fns/format#format runs |
| 21 | `DATEFNS-008` | [src/components/date-range-picker.tsx:28](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/components/date-range-picker.tsx#L28) | A condition decides whether date-fns#format runs |
| 22 | `DATEFNS-008` | [src/components/date-range-picker.tsx:32](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/components/date-range-picker.tsx#L32) | A condition decides whether date-fns#format runs |
| 23 | `DATEFNS-008` | [src/components/date-range-picker.tsx:32](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/components/date-range-picker.tsx#L32) | A condition decides whether date-fns#format runs |
| 24 | `DATEFNS-009` | [src/app/(main)/dashboard/default/\_components/performance-overview.tsx:292](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/default/_components/performance-overview.tsx#L292) | Unresolved argument of date-fns#parseISO |
| 25 | `DATEFNS-009` | [src/app/(main)/dashboard/default/\_components/performance-overview.tsx:305](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/default/_components/performance-overview.tsx#L305) | Unresolved argument of date-fns#parseISO |
| 26 | `DATEFNS-009` | [src/app/(main)/dashboard/default/\_components/recent-customers-table/columns.tsx:120](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/default/_components/recent-customers-table/columns.tsx#L120) | Unresolved argument of date-fns#parseISO |
| 27 | `DATEFNS-009` | [src/app/(main)/dashboard/default/\_components/recent-customers-table/columns.tsx:133](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/default/_components/recent-customers-table/columns.tsx#L133) | Unresolved argument of date-fns#parseISO |
| 28 | `DATEFNS-009` | [src/app/(main)/dashboard/ecommerce/\_components/recent-orders-table/columns.tsx:22](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/ecommerce/_components/recent-orders-table/columns.tsx#L22) | Unresolved argument of date-fns#parseISO |
| 29 | `DATEFNS-009` | [src/app/(main)/dashboard/hr/\_components/attendance-overview.tsx:68](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/hr/_components/attendance-overview.tsx#L68) | Unresolved argument of date-fns#parseISO |
| 30 | `DATEFNS-009` | [src/app/(main)/dashboard/hr/\_components/attendance-overview.tsx:78](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/hr/_components/attendance-overview.tsx#L78) | Unresolved argument of date-fns#parseISO |
| 31 | `DATEFNS-009` | [src/app/(main)/dashboard/invoice/\_components/invoice-details.tsx:108](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/invoice/_components/invoice-details.tsx#L108) | Unresolved argument of date-fns#parseISO |
| 32 | `DATEFNS-010` | [src/app/(main)/dashboard/(legacy)/finance-v1/\_components/card-overview.tsx:21](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/finance-v1/_components/card-overview.tsx#L21) | Unresolved argument of date-fns#addDays |
| 33 | `DATEFNS-010` | [src/app/(main)/dashboard/(legacy)/finance-v1/\_components/card-overview.tsx:28](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/finance-v1/_components/card-overview.tsx#L28) | Unresolved argument of date-fns#addDays |
| 34 | `DATEFNS-010` | [src/app/(main)/dashboard/(legacy)/finance-v1/\_components/card-overview.tsx:35](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/finance-v1/_components/card-overview.tsx#L35) | Unresolved argument of date-fns#addDays |
| 35 | `DATEFNS-010` | [src/app/(main)/dashboard/(legacy)/finance-v1/\_components/card-overview.tsx:42](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/finance-v1/_components/card-overview.tsx#L42) | Unresolved argument of date-fns#addDays |
| 36 | `DATEFNS-010` | [src/app/(main)/dashboard/academy/\_components/upcoming-events.tsx:53](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/academy/_components/upcoming-events.tsx#L53) | Unresolved argument of date-fns#addDays |
| 37 | `DATEFNS-010` | [src/app/(main)/dashboard/productivity/\_components/projects-section.tsx:18](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/productivity/_components/projects-section.tsx#L18) | Unresolved argument of date-fns#addDays |
| 38 | `DATEFNS-010` | [src/app/(main)/dashboard/productivity/\_components/projects-section.tsx:26](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/productivity/_components/projects-section.tsx#L26) | Unresolved argument of date-fns#addDays |
| 39 | `DATEFNS-010` | [src/app/(main)/dashboard/productivity/\_components/projects-section.tsx:34](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/productivity/_components/projects-section.tsx#L34) | Unresolved argument of date-fns#addDays |
| 40 | `DATEFNS-012` | [src/app/(main)/dashboard/(legacy)/analytics-v1/\_components/analytics-overview.tsx:128](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/analytics-v1/_components/analytics-overview.tsx#L128) | Cannot verify date-fns#eachDayOfInterval start, end |
| 41 | `DATEFNS-015` | [src/app/(main)/mail/\_components/mail-list.tsx:109](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/mail/_components/mail-list.tsx#L109) | A condition decides whether date-fns#formatDistanceToNow runs |
| 42 | `NEXT-FETCH-001` | [src/app/(external)/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28external%29/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-FETCH-001` | [src/app/(main)/dashboard/crypto/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/crypto/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-FETCH-001` | [src/app/(main)/dashboard/hr/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/hr/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-FETCH-001` | [src/app/(main)/dashboard/infrastructure/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/infrastructure/page.tsx#L1) | Unresolved nested view calls |
| 46 | `NEXT-FETCH-001` | [src/app/(main)/dashboard/layout.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 47 | `NEXT-FETCH-001` | [src/app/(main)/dashboard/patient-monitoring/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/patient-monitoring/page.tsx#L1) | Unresolved nested view calls |
| 48 | `NEXT-FETCH-001` | [src/app/(main)/mail/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/mail/page.tsx#L1) | Unresolved nested view calls |
| 49 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 50 | `NEXT-IMAGE-001` | [src/app/(main)/dashboard/pos/\_components/checkout.tsx:72](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/pos/_components/checkout.tsx#L72) | Cannot verify next/image#default width, height |
| 51 | `NEXT-IMAGE-001` | [src/app/(main)/dashboard/products/\_components/product-images-field.tsx:108](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/products/_components/product-images-field.tsx#L108) | Cannot verify next/image#default width, height |
| 52 | `NEXT-LINK-001` | [src/app/(external)/\_components/overview.tsx:80](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28external%29/_components/overview.tsx#L80) | Cannot verify next/link#default href, as |
| 53 | `NEXT-LINK-001` | [src/app/(main)/dashboard/\_components/header/github-repositories-menu.tsx:50](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/_components/header/github-repositories-menu.tsx#L50) | Cannot verify next/link#default href, as |
| 54 | `NEXT-LINK-001` | [src/app/(main)/dashboard/\_components/sidebar/nav-main.tsx:181](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/_components/sidebar/nav-main.tsx#L181) | Cannot verify next/link#default href, as |
| 55 | `NEXT-LINK-001` | [src/app/(main)/dashboard/\_components/sidebar/nav-main.tsx:230](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/_components/sidebar/nav-main.tsx#L230) | Cannot verify next/link#default href, as |
| 56 | `NEXT-LINK-001` | [src/app/(main)/dashboard/\_components/sidebar/nav-main.tsx:278](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/_components/sidebar/nav-main.tsx#L278) | Cannot verify next/link#default href, as |
| 57 | `NEXT-RSC-001` | [src/app/(external)/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28external%29/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [src/app/(main)/dashboard/crypto/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/crypto/page.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-RSC-001` | [src/app/(main)/dashboard/hr/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/hr/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-RSC-001` | [src/app/(main)/dashboard/infrastructure/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/infrastructure/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-RSC-001` | [src/app/(main)/dashboard/layout.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-RSC-001` | [src/app/(main)/dashboard/patient-monitoring/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/patient-monitoring/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-RSC-001` | [src/app/(main)/mail/page.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/mail/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 65 | `REACT-013` | [src/app/(main)/dashboard/patient-monitoring/\_components/use-realtime-tick.ts:16](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/patient-monitoring/_components/use-realtime-tick.ts#L16) | Unresolved argument of react#useSyncExternalStore |
| 66 | `REACT-013` | [src/app/(main)/dashboard/patient-monitoring/\_components/use-realtime-tick.ts:21](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/patient-monitoring/_components/use-realtime-tick.ts#L21) | Unresolved argument of react#useSyncExternalStore |
| 67 | `REACT-014` | [src/app/(main)/dashboard/patient-monitoring/\_components/use-realtime-tick.ts:16](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/patient-monitoring/_components/use-realtime-tick.ts#L16) | Unresolved argument of react#useSyncExternalStore |
| 68 | `REACT-014` | [src/app/(main)/dashboard/patient-monitoring/\_components/use-realtime-tick.ts:21](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/patient-monitoring/_components/use-realtime-tick.ts#L21) | Unresolved argument of react#useSyncExternalStore |
| 69 | `RHF-010` | [src/app/(main)/dashboard/invoice/\_components/invoice-details.tsx:52](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/invoice/_components/invoice-details.tsx#L52) | Cannot verify react-hook-form#Controller name |
| 70 | `TQ-TABLE-002` | [src/app/(main)/dashboard/(legacy)/analytics-v1/\_components/analytics-actions-risk-ledger.tsx:253](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/analytics-v1/_components/analytics-actions-risk-ledger.tsx#L253) | Cannot verify @tanstack/react-table#useTable features |
| 71 | `TQ-TABLE-002` | [src/app/(main)/dashboard/(legacy)/crm-v1/\_components/recent-leads-table/table.tsx:57](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/crm-v1/_components/recent-leads-table/table.tsx#L57) | Cannot verify @tanstack/react-table#useTable features |
| 72 | `TQ-TABLE-002` | [src/app/(main)/dashboard/(legacy)/default-v1/\_components/proposal-sections-table/table.tsx:62](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/%28legacy%29/default-v1/_components/proposal-sections-table/table.tsx#L62) | Cannot verify @tanstack/react-table#useTable features |
| 73 | `TQ-TABLE-002` | [src/app/(main)/dashboard/crm/\_components/opportunities-section.tsx:56](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/crm/_components/opportunities-section.tsx#L56) | Cannot verify @tanstack/react-table#useTable features |
| 74 | `TQ-TABLE-002` | [src/app/(main)/dashboard/crypto/\_components/account-activity.tsx:45](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/crypto/_components/account-activity.tsx#L45) | Cannot verify @tanstack/react-table#useTable features |
| 75 | `TQ-TABLE-002` | [src/app/(main)/dashboard/default/\_components/recent-customers-table/table.tsx:84](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/default/_components/recent-customers-table/table.tsx#L84) | Cannot verify @tanstack/react-table#useTable features |
| 76 | `TQ-TABLE-002` | [src/app/(main)/dashboard/ecommerce/\_components/recent-orders.tsx:42](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/ecommerce/_components/recent-orders.tsx#L42) | Cannot verify @tanstack/react-table#useTable features |
| 77 | `TQ-TABLE-002` | [src/app/(main)/dashboard/kanban/\_components/kanban-table.tsx:69](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/kanban/_components/kanban-table.tsx#L69) | Cannot verify @tanstack/react-table#useTable features |
| 78 | `TQ-TABLE-002` | [src/app/(main)/dashboard/products/\_components/products.tsx:41](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/products/_components/products.tsx#L41) | Cannot verify @tanstack/react-table#useTable features |
| 79 | `TQ-TABLE-002` | [src/app/(main)/dashboard/roles/\_components/roles.tsx:49](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/roles/_components/roles.tsx#L49) | Cannot verify @tanstack/react-table#useTable features |
| 80 | `TQ-TABLE-002` | [src/app/(main)/dashboard/tasks/\_components/tasks.tsx:60](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/tasks/_components/tasks.tsx#L60) | Cannot verify @tanstack/react-table#useTable features |
| 81 | `TQ-TABLE-002` | [src/app/(main)/dashboard/users/\_components/users.tsx:44](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/3ec8ae6351bc60007d165209ce38563c4be0d804/src/app/%28main%29/dashboard/users/_components/users.tsx#L44) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 0 | 301 | 23 | 1,812 |
| `react` | 19.3.1 | 0 | 92 | 4 | 0 |
| `date-fns` | 4.4.0 | 0 | 26 | 41 | 0 |
| `@tanstack/react-table` | 9.3.7 | 0 | 49 | 12 | 0 |
| `zod` | 4.6.7 | 0 | 53 | 0 | 0 |
| `react-hook-form` | 7.94.0 | 0 | 47 | 1 | 0 |
| `zustand` | 5.1.1 | 0 | 11 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **580** | **81** | **1,812** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 20 | 23 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 8 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 4 | 8 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 2 | 0 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 3 | 0 | 812 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 39 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 815 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 90 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 37 | 8 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 38 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 1 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 15 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 45 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-REDIRECT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L91-L108) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 118 | 8 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 45 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 3 | 0 | 41 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 19 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 19 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 47 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 13 | 0 | 0 |
| [`RHF-003`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useFieldArray.ts#L77-L85) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 4 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 4 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 4 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 4 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 4 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 12 | 1 | 0 |
| [`RHF-011`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/fieldArray.ts#L6-L17) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 12 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 12 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 12 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 12 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 12 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 40 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@biomejs/biome`, `@dnd-kit/abstract`, `@dnd-kit/helpers`, `@dnd-kit/react`, `@fullcalendar/react`, `@hookform/resolvers`, `@shadcn/react`, `@tailwindcss/postcss`, `@types/d3-geo`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/topojson-client`, `babel-plugin-react-compiler`, `class-variance-authority`, `cmdk`, `cn`, `d3-geo`, `embla-carousel-react`, `geist`, `husky`, `input-otp`, `lint-staged`, `lucide-react`, `next-themes`, `postcss`, `radix-ui`, `react-day-picker`, `react-resizable-panels`, `recharts`, `shadcn`, `shiki`, `simple-icons`, `sonner`, `temporal-polyfill`, `topojson-client`, `ts-node`, `tw-animate-css`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/arhamkhnz/next-shadcn-admin-dashboard.git
cd next-shadcn-admin-dashboard
git checkout 3ec8ae6351bc60007d165209ce38563c4be0d804
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
