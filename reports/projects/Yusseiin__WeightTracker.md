# Yusseiin/WeightTracker

The scan reported no problems. 163 of the 1,909 checks stayed open.

| | |
|---|---|
| Project | [Yusseiin/WeightTracker](https://github.com/Yusseiin/WeightTracker) |
| Commit | [`065da11`](https://github.com/Yusseiin/WeightTracker/tree/065da11325f0f9bb54084b25ad2b63cf90b0d999) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 178 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,909 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 396 | The code follows the rule |
| Open | 163 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,350 | The rule does not concern this place or the installed version |
| **Total** | **1,909** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Yusseiin__WeightTracker.csv](Yusseiin__WeightTracker.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 52 | Another function builds it. |
| The call cannot be followed | 52 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 32 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 3 | It comes from other components or from a condition. |
| **Total** | **163** | |

<details>
<summary>All 163 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [components/add-medication-dialog.tsx:112](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/add-medication-dialog.tsx#L112) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [components/add-pressure-dialog.tsx:86](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/add-pressure-dialog.tsx#L86) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [components/add-pressure-dialog.tsx:87](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/add-pressure-dialog.tsx#L87) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [components/body-measurements-table.tsx:109](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/body-measurements-table.tsx#L109) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [components/body-measurements-table.tsx:111](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/body-measurements-table.tsx#L111) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [components/edit-body-measurement-dialog.tsx:95](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-body-measurement-dialog.tsx#L95) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-008` | [components/edit-body-measurement-dialog.tsx:96](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-body-measurement-dialog.tsx#L96) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [components/edit-entry-dialog.tsx:107](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-entry-dialog.tsx#L107) | A condition decides whether date-fns#format runs |
| 9 | `DATEFNS-008` | [components/edit-entry-dialog.tsx:109](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-entry-dialog.tsx#L109) | A condition decides whether date-fns#format runs |
| 10 | `DATEFNS-008` | [components/edit-injection-dialog.tsx:98](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-injection-dialog.tsx#L98) | A condition decides whether date-fns#format runs |
| 11 | `DATEFNS-008` | [components/edit-pressure-dialog.tsx:102](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-pressure-dialog.tsx#L102) | A condition decides whether date-fns#format runs |
| 12 | `DATEFNS-008` | [components/entries-table.tsx:519](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/entries-table.tsx#L519) | Unresolved argument of date-fns#format |
| 13 | `DATEFNS-008` | [components/medication-manager.tsx:362](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/medication-manager.tsx#L362) | Unresolved argument of date-fns#format |
| 14 | `DATEFNS-008` | [components/medication-manager.tsx:521](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/medication-manager.tsx#L521) | A condition decides whether date-fns#format runs |
| 15 | `DATEFNS-008` | [components/medication-manager.tsx:586](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/medication-manager.tsx#L586) | A condition decides whether date-fns#format runs |
| 16 | `DATEFNS-008` | [components/recent-entries.tsx:87](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/recent-entries.tsx#L87) | Unresolved argument of date-fns#format |
| 17 | `DATEFNS-008` | [lib/date-utils.ts:92](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/lib/date-utils.ts#L92) | Unresolved argument of date-fns#format |
| 18 | `DATEFNS-008` | [lib/date-utils.ts:103](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/lib/date-utils.ts#L103) | Unresolved argument of date-fns#format |
| 19 | `DATEFNS-009` | [components/add-body-measurement-dialog.tsx:138](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/add-body-measurement-dialog.tsx#L138) | Unresolved argument of date-fns#parseISO |
| 20 | `DATEFNS-009` | [components/add-injection-dialog.tsx:159](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/add-injection-dialog.tsx#L159) | A condition decides whether date-fns#parseISO runs |
| 21 | `DATEFNS-009` | [components/add-medication-dialog.tsx:112](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/add-medication-dialog.tsx#L112) | A condition decides whether date-fns#parseISO runs |
| 22 | `DATEFNS-009` | [components/add-medication-dialog.tsx:236](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/add-medication-dialog.tsx#L236) | A condition decides whether date-fns#parseISO runs |
| 23 | `DATEFNS-009` | [components/add-pressure-dialog.tsx:108](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/add-pressure-dialog.tsx#L108) | A condition decides whether date-fns#parseISO runs |
| 24 | `DATEFNS-009` | [components/add-steps-dialog.tsx:88](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/add-steps-dialog.tsx#L88) | A condition decides whether date-fns#parseISO runs |
| 25 | `DATEFNS-009` | [components/add-water-dialog.tsx:120](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/add-water-dialog.tsx#L120) | A condition decides whether date-fns#parseISO runs |
| 26 | `DATEFNS-009` | [components/body-measurements-table.tsx:92](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/body-measurements-table.tsx#L92) | Unresolved argument of date-fns#parseISO |
| 27 | `DATEFNS-009` | [components/edit-body-measurement-dialog.tsx:94](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-body-measurement-dialog.tsx#L94) | A condition decides whether date-fns#parseISO runs |
| 28 | `DATEFNS-009` | [components/edit-body-measurement-dialog.tsx:157](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-body-measurement-dialog.tsx#L157) | Unresolved argument of date-fns#parseISO |
| 29 | `DATEFNS-009` | [components/edit-injection-dialog.tsx:98](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-injection-dialog.tsx#L98) | A condition decides whether date-fns#parseISO runs |
| 30 | `DATEFNS-009` | [components/edit-injection-dialog.tsx:114](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-injection-dialog.tsx#L114) | A condition decides whether date-fns#parseISO runs |
| 31 | `DATEFNS-009` | [components/edit-medication-dialog.tsx:85](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-medication-dialog.tsx#L85) | Unresolved argument of date-fns#parseISO |
| 32 | `DATEFNS-009` | [components/edit-medication-dialog.tsx:107](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-medication-dialog.tsx#L107) | A condition decides whether date-fns#parseISO runs |
| 33 | `DATEFNS-009` | [components/edit-pressure-dialog.tsx:92](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-pressure-dialog.tsx#L92) | Unresolved argument of date-fns#parseISO |
| 34 | `DATEFNS-009` | [components/edit-pressure-dialog.tsx:119](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-pressure-dialog.tsx#L119) | A condition decides whether date-fns#parseISO runs |
| 35 | `DATEFNS-009` | [components/edit-steps-dialog.tsx:76](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-steps-dialog.tsx#L76) | Unresolved argument of date-fns#parseISO |
| 36 | `DATEFNS-009` | [components/edit-steps-dialog.tsx:99](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-steps-dialog.tsx#L99) | A condition decides whether date-fns#parseISO runs |
| 37 | `DATEFNS-009` | [components/edit-water-dialog.tsx:79](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-water-dialog.tsx#L79) | Unresolved argument of date-fns#parseISO |
| 38 | `DATEFNS-009` | [components/edit-water-dialog.tsx:110](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/edit-water-dialog.tsx#L110) | A condition decides whether date-fns#parseISO runs |
| 39 | `DATEFNS-009` | [components/entries-table.tsx:519](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/entries-table.tsx#L519) | Unresolved argument of date-fns#parseISO |
| 40 | `DATEFNS-009` | [components/medication-reminder-banner.tsx:32](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/medication-reminder-banner.tsx#L32) | Unresolved argument of date-fns#parseISO |
| 41 | `DATEFNS-009` | [components/today-recap.tsx:31](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/today-recap.tsx#L31) | Unresolved argument of date-fns#parseISO |
| 42 | `DATEFNS-009` | [components/today-recap.tsx:85](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/today-recap.tsx#L85) | Unresolved argument of date-fns#parseISO |
| 43 | `DATEFNS-009` | [components/weight-chart.tsx:270](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/weight-chart.tsx#L270) | Unresolved argument of date-fns#parseISO |
| 44 | `DATEFNS-009` | [components/weight-chart.tsx:274](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/weight-chart.tsx#L274) | Unresolved argument of date-fns#parseISO |
| 45 | `DATEFNS-009` | [components/weight-chart.tsx:274](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/weight-chart.tsx#L274) | Unresolved argument of date-fns#parseISO |
| 46 | `DATEFNS-009` | [components/weight-chart.tsx:299](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/weight-chart.tsx#L299) | Unresolved argument of date-fns#parseISO |
| 47 | `DATEFNS-009` | [components/weight-chart.tsx:303](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/weight-chart.tsx#L303) | Unresolved argument of date-fns#parseISO |
| 48 | `DATEFNS-009` | [components/weight-chart.tsx:303](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/weight-chart.tsx#L303) | Unresolved argument of date-fns#parseISO |
| 49 | `DATEFNS-009` | [components/weight-chart.tsx:357](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/weight-chart.tsx#L357) | Unresolved argument of date-fns#parseISO |
| 50 | `DATEFNS-009` | [lib/csv-export.ts:66](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/lib/csv-export.ts#L66) | Unresolved argument of date-fns#parseISO |
| 51 | `DATEFNS-009` | [lib/csv-export.ts:74](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/lib/csv-export.ts#L74) | Unresolved argument of date-fns#parseISO |
| 52 | `DATEFNS-012` | [components/weight-chart.tsx:363](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/weight-chart.tsx#L363) | Cannot verify date-fns#eachDayOfInterval start, end |
| 53 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/layout.tsx#L1) | Unsupported view flow |
| 54 | `NEXT-HANDLER-001` | [app/api/auth/change-nickname/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/change-nickname/route.ts#L6) | Unresolved result flow for POST |
| 55 | `NEXT-HANDLER-001` | [app/api/auth/change-password/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/change-password/route.ts#L6) | Unresolved result flow for POST |
| 56 | `NEXT-HANDLER-001` | [app/api/auth/change-username/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/change-username/route.ts#L6) | Unresolved result flow for POST |
| 57 | `NEXT-HANDLER-001` | [app/api/auth/login/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/login/route.ts#L7) | Unresolved result flow for POST |
| 58 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/logout/route.ts#L6) | Unresolved result flow for POST |
| 59 | `NEXT-HANDLER-001` | [app/api/auth/me/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/me/route.ts#L6) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [app/api/body-measurements/route.ts:75](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/body-measurements/route.ts#L75) | Unresolved result flow for GET |
| 61 | `NEXT-HANDLER-001` | [app/api/body-measurements/route.ts:103](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/body-measurements/route.ts#L103) | Unresolved result flow for POST |
| 62 | `NEXT-HANDLER-001` | [app/api/body-measurements/route.ts:164](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/body-measurements/route.ts#L164) | Unresolved result flow for PATCH |
| 63 | `NEXT-HANDLER-001` | [app/api/body-measurements/route.ts:246](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/body-measurements/route.ts#L246) | Unresolved result flow for DELETE |
| 64 | `NEXT-HANDLER-001` | [app/api/entries/\[id\]/route.ts:11](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/entries/%5Bid%5D/route.ts#L11) | Unresolved result flow for DELETE |
| 65 | `NEXT-HANDLER-001` | [app/api/entries/\[id\]/route.ts:47](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/entries/%5Bid%5D/route.ts#L47) | Unresolved result flow for PATCH |
| 66 | `NEXT-HANDLER-001` | [app/api/entries/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/entries/route.ts#L7) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [app/api/entries/route.ts:33](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/entries/route.ts#L33) | Unresolved result flow for POST |
| 68 | `NEXT-HANDLER-001` | [app/api/export/route.ts:61](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/export/route.ts#L61) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [app/api/injections/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/injections/route.ts#L7) | Unresolved result flow for GET |
| 70 | `NEXT-HANDLER-001` | [app/api/injections/route.ts:59](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/injections/route.ts#L59) | Unresolved result flow for POST |
| 71 | `NEXT-HANDLER-001` | [app/api/injections/route.ts:136](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/injections/route.ts#L136) | Unresolved result flow for PATCH |
| 72 | `NEXT-HANDLER-001` | [app/api/injections/route.ts:220](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/injections/route.ts#L220) | Unresolved result flow for DELETE |
| 73 | `NEXT-HANDLER-001` | [app/api/medications/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/medications/route.ts#L7) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [app/api/medications/route.ts:48](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/medications/route.ts#L48) | Unresolved result flow for POST |
| 75 | `NEXT-HANDLER-001` | [app/api/medications/route.ts:117](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/medications/route.ts#L117) | Unresolved result flow for PATCH |
| 76 | `NEXT-HANDLER-001` | [app/api/medications/route.ts:193](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/medications/route.ts#L193) | Unresolved result flow for DELETE |
| 77 | `NEXT-HANDLER-001` | [app/api/photos/\[entryType\]/\[entryId\]/route.ts:15](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/photos/%5BentryType%5D/%5BentryId%5D/route.ts#L15) | Unresolved result flow for GET |
| 78 | `NEXT-HANDLER-001` | [app/api/photos/\[entryType\]/\[entryId\]/route.ts:56](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/photos/%5BentryType%5D/%5BentryId%5D/route.ts#L56) | Unresolved result flow for POST |
| 79 | `NEXT-HANDLER-001` | [app/api/photos/\[entryType\]/\[entryId\]/route.ts:91](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/photos/%5BentryType%5D/%5BentryId%5D/route.ts#L91) | Unresolved result flow for DELETE |
| 80 | `NEXT-HANDLER-001` | [app/api/photos/route.ts:8](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/photos/route.ts#L8) | Unresolved result flow for GET |
| 81 | `NEXT-HANDLER-001` | [app/api/pressure/route.ts:17](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/pressure/route.ts#L17) | Unresolved result flow for GET |
| 82 | `NEXT-HANDLER-001` | [app/api/pressure/route.ts:58](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/pressure/route.ts#L58) | Unresolved result flow for POST |
| 83 | `NEXT-HANDLER-001` | [app/api/pressure/route.ts:127](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/pressure/route.ts#L127) | Unresolved result flow for PATCH |
| 84 | `NEXT-HANDLER-001` | [app/api/pressure/route.ts:203](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/pressure/route.ts#L203) | Unresolved result flow for DELETE |
| 85 | `NEXT-HANDLER-001` | [app/api/quote/route.ts:136](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/quote/route.ts#L136) | Unresolved result flow for GET |
| 86 | `NEXT-HANDLER-001` | [app/api/settings/route.ts:345](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/settings/route.ts#L345) | Unresolved result flow for GET |
| 87 | `NEXT-HANDLER-001` | [app/api/settings/route.ts:373](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/settings/route.ts#L373) | Unresolved result flow for PUT |
| 88 | `NEXT-HANDLER-001` | [app/api/steps/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/steps/route.ts#L7) | Unresolved result flow for GET |
| 89 | `NEXT-HANDLER-001` | [app/api/steps/route.ts:48](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/steps/route.ts#L48) | Unresolved result flow for POST |
| 90 | `NEXT-HANDLER-001` | [app/api/steps/route.ts:101](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/steps/route.ts#L101) | Unresolved result flow for PATCH |
| 91 | `NEXT-HANDLER-001` | [app/api/steps/route.ts:161](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/steps/route.ts#L161) | Unresolved result flow for DELETE |
| 92 | `NEXT-HANDLER-001` | [app/api/tokens/\[id\]/regenerate/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/tokens/%5Bid%5D/regenerate/route.ts#L7) | Unresolved result flow for POST |
| 93 | `NEXT-HANDLER-001` | [app/api/tokens/\[id\]/route.ts:10](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/tokens/%5Bid%5D/route.ts#L10) | Unresolved result flow for PATCH |
| 94 | `NEXT-HANDLER-001` | [app/api/tokens/\[id\]/route.ts:47](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/tokens/%5Bid%5D/route.ts#L47) | Unresolved result flow for DELETE |
| 95 | `NEXT-HANDLER-001` | [app/api/tokens/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/tokens/route.ts#L7) | Unresolved result flow for GET |
| 96 | `NEXT-HANDLER-001` | [app/api/tokens/route.ts:23](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/tokens/route.ts#L23) | Unresolved result flow for POST |
| 97 | `NEXT-HANDLER-001` | [app/api/users/\[username\]/route.ts:10](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/users/%5Busername%5D/route.ts#L10) | Unresolved result flow for GET |
| 98 | `NEXT-HANDLER-001` | [app/api/users/\[username\]/route.ts:53](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/users/%5Busername%5D/route.ts#L53) | Unresolved result flow for PATCH |
| 99 | `NEXT-HANDLER-001` | [app/api/users/\[username\]/route.ts:111](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/users/%5Busername%5D/route.ts#L111) | Unresolved result flow for DELETE |
| 100 | `NEXT-HANDLER-001` | [app/api/users/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/users/route.ts#L6) | Unresolved result flow for GET |
| 101 | `NEXT-HANDLER-001` | [app/api/users/route.ts:41](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/users/route.ts#L41) | Unresolved result flow for POST |
| 102 | `NEXT-HANDLER-001` | [app/api/water/route.ts:31](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/water/route.ts#L31) | Unresolved result flow for GET |
| 103 | `NEXT-HANDLER-001` | [app/api/water/route.ts:91](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/water/route.ts#L91) | Unresolved result flow for POST |
| 104 | `NEXT-HANDLER-001` | [app/api/water/route.ts:142](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/water/route.ts#L142) | Unresolved result flow for DELETE |
| 105 | `NEXT-HANDLER-001` | [app/api/water/route.ts:184](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/water/route.ts#L184) | Unresolved result flow for PATCH |
| 106 | `NEXT-ISR-001` | [app/api/auth/change-nickname/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/change-nickname/route.ts#L6) | Unsupported invocation path |
| 107 | `NEXT-ISR-001` | [app/api/auth/change-password/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/change-password/route.ts#L6) | Unsupported invocation path |
| 108 | `NEXT-ISR-001` | [app/api/auth/change-username/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/change-username/route.ts#L6) | Unsupported invocation path |
| 109 | `NEXT-ISR-001` | [app/api/auth/login/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/login/route.ts#L7) | Unsupported invocation path |
| 110 | `NEXT-ISR-001` | [app/api/auth/logout/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/logout/route.ts#L6) | Unsupported invocation path |
| 111 | `NEXT-ISR-001` | [app/api/auth/me/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/auth/me/route.ts#L6) | Unsupported invocation path |
| 112 | `NEXT-ISR-001` | [app/api/body-measurements/route.ts:75](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/body-measurements/route.ts#L75) | Unsupported invocation path |
| 113 | `NEXT-ISR-001` | [app/api/body-measurements/route.ts:103](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/body-measurements/route.ts#L103) | Unsupported invocation path |
| 114 | `NEXT-ISR-001` | [app/api/body-measurements/route.ts:164](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/body-measurements/route.ts#L164) | Unsupported invocation path |
| 115 | `NEXT-ISR-001` | [app/api/body-measurements/route.ts:246](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/body-measurements/route.ts#L246) | Unsupported invocation path |
| 116 | `NEXT-ISR-001` | [app/api/entries/\[id\]/route.ts:11](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/entries/%5Bid%5D/route.ts#L11) | Unsupported invocation path |
| 117 | `NEXT-ISR-001` | [app/api/entries/\[id\]/route.ts:47](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/entries/%5Bid%5D/route.ts#L47) | Unsupported invocation path |
| 118 | `NEXT-ISR-001` | [app/api/entries/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/entries/route.ts#L7) | Unsupported invocation path |
| 119 | `NEXT-ISR-001` | [app/api/entries/route.ts:33](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/entries/route.ts#L33) | Unsupported invocation path |
| 120 | `NEXT-ISR-001` | [app/api/export/route.ts:61](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/export/route.ts#L61) | Unsupported invocation path |
| 121 | `NEXT-ISR-001` | [app/api/injections/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/injections/route.ts#L7) | Unsupported invocation path |
| 122 | `NEXT-ISR-001` | [app/api/injections/route.ts:59](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/injections/route.ts#L59) | Unsupported invocation path |
| 123 | `NEXT-ISR-001` | [app/api/injections/route.ts:136](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/injections/route.ts#L136) | Unsupported invocation path |
| 124 | `NEXT-ISR-001` | [app/api/injections/route.ts:220](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/injections/route.ts#L220) | Unsupported invocation path |
| 125 | `NEXT-ISR-001` | [app/api/medications/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/medications/route.ts#L7) | Unsupported invocation path |
| 126 | `NEXT-ISR-001` | [app/api/medications/route.ts:48](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/medications/route.ts#L48) | Unsupported invocation path |
| 127 | `NEXT-ISR-001` | [app/api/medications/route.ts:117](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/medications/route.ts#L117) | Unsupported invocation path |
| 128 | `NEXT-ISR-001` | [app/api/medications/route.ts:193](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/medications/route.ts#L193) | Unsupported invocation path |
| 129 | `NEXT-ISR-001` | [app/api/photos/\[entryType\]/\[entryId\]/route.ts:15](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/photos/%5BentryType%5D/%5BentryId%5D/route.ts#L15) | Unsupported invocation path |
| 130 | `NEXT-ISR-001` | [app/api/photos/\[entryType\]/\[entryId\]/route.ts:56](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/photos/%5BentryType%5D/%5BentryId%5D/route.ts#L56) | Unsupported invocation path |
| 131 | `NEXT-ISR-001` | [app/api/photos/\[entryType\]/\[entryId\]/route.ts:91](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/photos/%5BentryType%5D/%5BentryId%5D/route.ts#L91) | Unsupported invocation path |
| 132 | `NEXT-ISR-001` | [app/api/photos/route.ts:8](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/photos/route.ts#L8) | Unsupported invocation path |
| 133 | `NEXT-ISR-001` | [app/api/pressure/route.ts:17](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/pressure/route.ts#L17) | Unsupported invocation path |
| 134 | `NEXT-ISR-001` | [app/api/pressure/route.ts:58](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/pressure/route.ts#L58) | Unsupported invocation path |
| 135 | `NEXT-ISR-001` | [app/api/pressure/route.ts:127](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/pressure/route.ts#L127) | Unsupported invocation path |
| 136 | `NEXT-ISR-001` | [app/api/pressure/route.ts:203](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/pressure/route.ts#L203) | Unsupported invocation path |
| 137 | `NEXT-ISR-001` | [app/api/quote/route.ts:136](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/quote/route.ts#L136) | Unsupported invocation path |
| 138 | `NEXT-ISR-001` | [app/api/settings/route.ts:345](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/settings/route.ts#L345) | Unsupported invocation path |
| 139 | `NEXT-ISR-001` | [app/api/settings/route.ts:373](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/settings/route.ts#L373) | Unsupported invocation path |
| 140 | `NEXT-ISR-001` | [app/api/steps/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/steps/route.ts#L7) | Unsupported invocation path |
| 141 | `NEXT-ISR-001` | [app/api/steps/route.ts:48](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/steps/route.ts#L48) | Unsupported invocation path |
| 142 | `NEXT-ISR-001` | [app/api/steps/route.ts:101](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/steps/route.ts#L101) | Unsupported invocation path |
| 143 | `NEXT-ISR-001` | [app/api/steps/route.ts:161](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/steps/route.ts#L161) | Unsupported invocation path |
| 144 | `NEXT-ISR-001` | [app/api/tokens/\[id\]/regenerate/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/tokens/%5Bid%5D/regenerate/route.ts#L7) | Unresolved invocation target |
| 145 | `NEXT-ISR-001` | [app/api/tokens/\[id\]/route.ts:10](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/tokens/%5Bid%5D/route.ts#L10) | Unsupported invocation path |
| 146 | `NEXT-ISR-001` | [app/api/tokens/\[id\]/route.ts:47](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/tokens/%5Bid%5D/route.ts#L47) | Unresolved invocation target |
| 147 | `NEXT-ISR-001` | [app/api/tokens/route.ts:7](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/tokens/route.ts#L7) | Unresolved invocation target |
| 148 | `NEXT-ISR-001` | [app/api/tokens/route.ts:23](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/tokens/route.ts#L23) | Unsupported invocation path |
| 149 | `NEXT-ISR-001` | [app/api/users/\[username\]/route.ts:10](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/users/%5Busername%5D/route.ts#L10) | Unsupported invocation path |
| 150 | `NEXT-ISR-001` | [app/api/users/\[username\]/route.ts:53](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/users/%5Busername%5D/route.ts#L53) | Unsupported invocation path |
| 151 | `NEXT-ISR-001` | [app/api/users/\[username\]/route.ts:111](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/users/%5Busername%5D/route.ts#L111) | Unsupported invocation path |
| 152 | `NEXT-ISR-001` | [app/api/users/route.ts:6](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/users/route.ts#L6) | Unsupported invocation path |
| 153 | `NEXT-ISR-001` | [app/api/users/route.ts:41](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/users/route.ts#L41) | Unsupported invocation path |
| 154 | `NEXT-ISR-001` | [app/api/water/route.ts:31](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/water/route.ts#L31) | Unsupported invocation path |
| 155 | `NEXT-ISR-001` | [app/api/water/route.ts:91](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/water/route.ts#L91) | Unsupported invocation path |
| 156 | `NEXT-ISR-001` | [app/api/water/route.ts:142](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/water/route.ts#L142) | Unsupported invocation path |
| 157 | `NEXT-ISR-001` | [app/api/water/route.ts:184](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/api/water/route.ts#L184) | Unsupported invocation path |
| 158 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/layout.tsx#L1) | Unsupported view flow |
| 159 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/app/layout.tsx#L1) | Unsupported view flow |
| 160 | `REACT-013` | [components/ui/carousel.tsx:74](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/ui/carousel.tsx#L74) | Unresolved argument of react#useSyncExternalStore |
| 161 | `REACT-013` | [components/ui/carousel.tsx:79](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/ui/carousel.tsx#L79) | Unresolved argument of react#useSyncExternalStore |
| 162 | `RHF-001` | [components/ui/form.tsx:40](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 163 | `RHF-010` | [components/ui/form.tsx:40](https://github.com/Yusseiin/WeightTracker/blob/065da11325f0f9bb54084b25ad2b63cf90b0d999/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 107 | 107 | 1,350 |
| `react` | 19.3.1 | 0 | 187 | 2 | 0 |
| `date-fns` | 4.4.0 | 0 | 43 | 52 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 35 | 2 | 0 |
| `zod` | 4.6.7 | 0 | 24 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **396** | **163** | **1,350** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 43 | 18 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 33 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 618 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 30 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 618 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 5 | 1 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 52 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 3 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 52 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 54 | 1 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 52 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 31 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 8 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 16 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 45 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 111 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 7 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 7 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 7 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 7 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 7 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-028`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-030`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 14 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 50 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@lucide/lab`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `bcryptjs`, `class-variance-authority`, `clsx`, `cmdk`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `input-otp`, `lucide-react`, `next-themes`, `react-day-picker`, `react-resizable-panels`, `recharts`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Yusseiin/WeightTracker.git
cd WeightTracker
git checkout 065da11325f0f9bb54084b25ad2b63cf90b0d999
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
