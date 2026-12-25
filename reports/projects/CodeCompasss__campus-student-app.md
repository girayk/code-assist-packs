# CodeCompasss/campus-student-app

The scan reported no problems. 240 of the 989 checks stayed open.

| | |
|---|---|
| Project | [CodeCompasss/campus-student-app](https://github.com/CodeCompasss/campus-student-app) |
| Commit | [`64a8644`](https://github.com/CodeCompasss/campus-student-app/tree/64a86440bdf5a0947cf764691b5b5781b60d2063) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 189 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 989 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 202 | The code follows the rule |
| Open | 240 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 547 | The rule does not concern this place or the installed version |
| **Total** | **989** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CodeCompasss__campus-student-app.csv](CodeCompasss__campus-student-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 200 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 10 | Another function builds it. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 6 | For example, a function builds the configuration. |
| **Total** | **240** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.js:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/next.config.js#L2))

<details>
<summary>All 240 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/app/attendance/calendar/page.tsx:241](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/calendar/page.tsx#L241) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/app/attendance/calendar/page.tsx:318](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/calendar/page.tsx#L318) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/app/attendance/calendar/page.tsx:416](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/calendar/page.tsx#L416) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [src/app/subject/\[id\]/page.tsx:149](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/subject/%5Bid%5D/page.tsx#L149) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [src/app/subject/\[id\]/page.tsx:176](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/subject/%5Bid%5D/page.tsx#L176) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [src/app/subject/\[id\]/page.tsx:198](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/subject/%5Bid%5D/page.tsx#L198) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [src/app/subject/\[id\]/page.tsx:206](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/subject/%5Bid%5D/page.tsx#L206) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [src/components/attendance/page.tsx:111](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/attendance/page.tsx#L111) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-008` | [src/components/attendance/page.tsx:200](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/attendance/page.tsx#L200) | Unresolved argument of date-fns#format |
| 10 | `DATEFNS-008` | [src/components/attendance/page.tsx:222](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/attendance/page.tsx#L222) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [src/components/attendance/page.tsx:276](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/attendance/page.tsx#L276) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [src/components/attendance/page.tsx:310](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/attendance/page.tsx#L310) | A condition decides whether date-fns#format runs |
| 13 | `DATEFNS-009` | [src/app/attendance/calendar/page.tsx:416](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/calendar/page.tsx#L416) | A condition decides whether date-fns#parseISO runs |
| 14 | `DATEFNS-009` | [src/app/subject/\[id\]/page.tsx:206](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/subject/%5Bid%5D/page.tsx#L206) | A condition decides whether date-fns#parseISO runs |
| 15 | `DATEFNS-009` | [src/components/attendance/page.tsx:310](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/attendance/page.tsx#L310) | A condition decides whether date-fns#parseISO runs |
| 16 | `DATEFNS-010` | [src/lib/sc.ts:42](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/lib/sc.ts#L42) | A condition decides whether date-fns#addDays runs |
| 17 | `DATEFNS-010` | [src/lib/sc.ts:44](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/lib/sc.ts#L44) | A condition decides whether date-fns#addDays runs |
| 18 | `DATEFNS-012` | [src/app/attendance/calendar/page.tsx:50](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/calendar/page.tsx#L50) | Cannot verify date-fns#eachDayOfInterval start, end |
| 19 | `DATEFNS-012` | [src/app/subject/\[id\]/page.tsx:55](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/subject/%5Bid%5D/page.tsx#L55) | Cannot verify date-fns#eachDayOfInterval start, end |
| 20 | `DATEFNS-012` | [src/components/attendance/page.tsx:43](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/attendance/page.tsx#L43) | Cannot verify date-fns#eachDayOfInterval start, end |
| 21 | `DATEFNS-012` | [src/lib/sc.ts:149](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/lib/sc.ts#L149) | Cannot verify date-fns#eachDayOfInterval start, end |
| 22 | `NEXT-APP-001` | [src/app/admin/Lost/add/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/add/page.tsx#L1) | - |
| 23 | `NEXT-APP-001` | [src/app/admin/Lost/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/page.tsx#L1) | - |
| 24 | `NEXT-APP-001` | [src/app/admin/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/page.tsx#L1) | - |
| 25 | `NEXT-APP-001` | [src/app/api/complaints/route.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/complaints/route.ts#L1) | - |
| 26 | `NEXT-APP-001` | [src/app/api/events/\[id\]/route.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/events/%5Bid%5D/route.ts#L1) | - |
| 27 | `NEXT-APP-001` | [src/app/api/events/route.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/events/route.ts#L1) | - |
| 28 | `NEXT-APP-001` | [src/app/api/og/route.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/og/route.tsx#L1) | - |
| 29 | `NEXT-APP-001` | [src/app/api/set-auth-cookie/route.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/set-auth-cookie/route.ts#L1) | - |
| 30 | `NEXT-APP-001` | [src/app/attendance/calendar/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/calendar/page.tsx#L1) | - |
| 31 | `NEXT-APP-001` | [src/app/attendance/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/page.tsx#L1) | - |
| 32 | `NEXT-APP-001` | [src/app/auth/newUser/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/newUser/page.tsx#L1) | - |
| 33 | `NEXT-APP-001` | [src/app/auth/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/page.tsx#L1) | - |
| 34 | `NEXT-APP-001` | [src/app/bus/\[busNumber\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/bus/%5BbusNumber%5D/page.tsx#L1) | - |
| 35 | `NEXT-APP-001` | [src/app/bus/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/bus/page.tsx#L1) | - |
| 36 | `NEXT-APP-001` | [src/app/calender/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/calender/page.tsx#L1) | - |
| 37 | `NEXT-APP-001` | [src/app/club/\[slug\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/club/%5Bslug%5D/page.tsx#L1) | - |
| 38 | `NEXT-APP-001` | [src/app/club/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/club/page.tsx#L1) | - |
| 39 | `NEXT-APP-001` | [src/app/collegeevent/addEvent/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/collegeevent/addEvent/page.tsx#L1) | - |
| 40 | `NEXT-APP-001` | [src/app/collegeevent/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/collegeevent/page.tsx#L1) | - |
| 41 | `NEXT-APP-001` | [src/app/complaint/new/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/complaint/new/page.tsx#L1) | - |
| 42 | `NEXT-APP-001` | [src/app/complaint/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/complaint/page.tsx#L1) | - |
| 43 | `NEXT-APP-001` | [src/app/events/\[id\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/events/%5Bid%5D/page.tsx#L1) | - |
| 44 | `NEXT-APP-001` | [src/app/events/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/events/page.tsx#L1) | - |
| 45 | `NEXT-APP-001` | [src/app/expense/montly/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/expense/montly/page.tsx#L1) | - |
| 46 | `NEXT-APP-001` | [src/app/expense/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/expense/page.tsx#L1) | - |
| 47 | `NEXT-APP-001` | [src/app/floor/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/floor/page.tsx#L1) | - |
| 48 | `NEXT-APP-001` | [src/app/home/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/home/page.tsx#L1) | - |
| 49 | `NEXT-APP-001` | [src/app/hostel/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/hostel/page.tsx#L1) | - |
| 50 | `NEXT-APP-001` | [src/app/lost/add/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/lost/add/page.tsx#L1) | - |
| 51 | `NEXT-APP-001` | [src/app/lost/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/lost/page.tsx#L1) | - |
| 52 | `NEXT-APP-001` | [src/app/map/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/map/page.tsx#L1) | - |
| 53 | `NEXT-APP-001` | [src/app/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/page.tsx#L1) | - |
| 54 | `NEXT-APP-001` | [src/app/profile/editProfile/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/profile/editProfile/page.tsx#L1) | - |
| 55 | `NEXT-APP-001` | [src/app/profile/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/profile/page.tsx#L1) | - |
| 56 | `NEXT-APP-001` | [src/app/sidebar/bugandfeature/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/bugandfeature/page.tsx#L1) | - |
| 57 | `NEXT-APP-001` | [src/app/sidebar/pwa-install/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/pwa-install/page.tsx#L1) | - |
| 58 | `NEXT-APP-001` | [src/app/sidebar/terms/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/terms/page.tsx#L1) | - |
| 59 | `NEXT-APP-001` | [src/app/sidebar/userguide/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/userguide/page.tsx#L1) | - |
| 60 | `NEXT-APP-001` | [src/app/studymaterial/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/studymaterial/page.tsx#L1) | - |
| 61 | `NEXT-APP-001` | [src/app/subject/\[id\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/subject/%5Bid%5D/page.tsx#L1) | - |
| 62 | `NEXT-CLIENT-001` | [src/app/admin/Lost/add/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/add/page.tsx#L2) | - |
| 63 | `NEXT-CLIENT-001` | [src/app/admin/Lost/add/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/add/page.tsx#L2) | - |
| 64 | `NEXT-CLIENT-001` | [src/app/admin/Lost/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/page.tsx#L1) | - |
| 65 | `NEXT-CLIENT-001` | [src/app/admin/Lost/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/page.tsx#L1) | - |
| 66 | `NEXT-CLIENT-001` | [src/app/attendance/calendar/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/calendar/page.tsx#L1) | - |
| 67 | `NEXT-CLIENT-001` | [src/app/attendance/calendar/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/calendar/page.tsx#L1) | - |
| 68 | `NEXT-CLIENT-001` | [src/app/attendance/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/page.tsx#L1) | - |
| 69 | `NEXT-CLIENT-001` | [src/app/attendance/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/page.tsx#L1) | - |
| 70 | `NEXT-CLIENT-001` | [src/app/auth/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/page.tsx#L2) | - |
| 71 | `NEXT-CLIENT-001` | [src/app/auth/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/page.tsx#L2) | - |
| 72 | `NEXT-CLIENT-001` | [src/app/bus/\[busNumber\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/bus/%5BbusNumber%5D/page.tsx#L1) | - |
| 73 | `NEXT-CLIENT-001` | [src/app/bus/\[busNumber\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/bus/%5BbusNumber%5D/page.tsx#L1) | - |
| 74 | `NEXT-CLIENT-001` | [src/app/bus/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/bus/page.tsx#L1) | - |
| 75 | `NEXT-CLIENT-001` | [src/app/bus/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/bus/page.tsx#L1) | - |
| 76 | `NEXT-CLIENT-001` | [src/app/club/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/club/page.tsx#L1) | - |
| 77 | `NEXT-CLIENT-001` | [src/app/club/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/club/page.tsx#L1) | - |
| 78 | `NEXT-CLIENT-001` | [src/app/collegeevent/addEvent/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/collegeevent/addEvent/page.tsx#L1) | - |
| 79 | `NEXT-CLIENT-001` | [src/app/collegeevent/addEvent/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/collegeevent/addEvent/page.tsx#L1) | - |
| 80 | `NEXT-CLIENT-001` | [src/app/collegeevent/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/collegeevent/page.tsx#L2) | - |
| 81 | `NEXT-CLIENT-001` | [src/app/collegeevent/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/collegeevent/page.tsx#L2) | - |
| 82 | `NEXT-CLIENT-001` | [src/app/complaint/new/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/complaint/new/page.tsx#L1) | - |
| 83 | `NEXT-CLIENT-001` | [src/app/complaint/new/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/complaint/new/page.tsx#L1) | - |
| 84 | `NEXT-CLIENT-001` | [src/app/complaint/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/complaint/page.tsx#L1) | - |
| 85 | `NEXT-CLIENT-001` | [src/app/complaint/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/complaint/page.tsx#L1) | - |
| 86 | `NEXT-CLIENT-001` | [src/app/expense/montly/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/expense/montly/page.tsx#L1) | - |
| 87 | `NEXT-CLIENT-001` | [src/app/expense/montly/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/expense/montly/page.tsx#L1) | - |
| 88 | `NEXT-CLIENT-001` | [src/app/expense/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/expense/page.tsx#L1) | - |
| 89 | `NEXT-CLIENT-001` | [src/app/expense/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/expense/page.tsx#L1) | - |
| 90 | `NEXT-CLIENT-001` | [src/app/floor/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/floor/page.tsx#L1) | - |
| 91 | `NEXT-CLIENT-001` | [src/app/floor/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/floor/page.tsx#L1) | - |
| 92 | `NEXT-CLIENT-001` | [src/app/lost/add/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/lost/add/page.tsx#L2) | - |
| 93 | `NEXT-CLIENT-001` | [src/app/lost/add/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/lost/add/page.tsx#L2) | - |
| 94 | `NEXT-CLIENT-001` | [src/app/lost/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/lost/page.tsx#L1) | - |
| 95 | `NEXT-CLIENT-001` | [src/app/lost/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/lost/page.tsx#L1) | - |
| 96 | `NEXT-CLIENT-001` | [src/app/map/page.tsx:4](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/map/page.tsx#L4) | - |
| 97 | `NEXT-CLIENT-001` | [src/app/map/page.tsx:4](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/map/page.tsx#L4) | - |
| 98 | `NEXT-CLIENT-001` | [src/app/profile/editProfile/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/profile/editProfile/page.tsx#L1) | - |
| 99 | `NEXT-CLIENT-001` | [src/app/profile/editProfile/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/profile/editProfile/page.tsx#L1) | - |
| 100 | `NEXT-CLIENT-001` | [src/app/profile/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/profile/page.tsx#L1) | - |
| 101 | `NEXT-CLIENT-001` | [src/app/profile/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/profile/page.tsx#L1) | - |
| 102 | `NEXT-CLIENT-001` | [src/app/sidebar/bugandfeature/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/bugandfeature/page.tsx#L2) | - |
| 103 | `NEXT-CLIENT-001` | [src/app/sidebar/bugandfeature/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/bugandfeature/page.tsx#L2) | - |
| 104 | `NEXT-CLIENT-001` | [src/app/sidebar/pwa-install/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/pwa-install/page.tsx#L2) | - |
| 105 | `NEXT-CLIENT-001` | [src/app/sidebar/pwa-install/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/pwa-install/page.tsx#L2) | - |
| 106 | `NEXT-CLIENT-001` | [src/app/sidebar/terms/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/terms/page.tsx#L2) | - |
| 107 | `NEXT-CLIENT-001` | [src/app/sidebar/terms/page.tsx:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/terms/page.tsx#L2) | - |
| 108 | `NEXT-CLIENT-001` | [src/app/sidebar/userguide/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/userguide/page.tsx#L1) | - |
| 109 | `NEXT-CLIENT-001` | [src/app/sidebar/userguide/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/userguide/page.tsx#L1) | - |
| 110 | `NEXT-CLIENT-001` | [src/app/subject/\[id\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/subject/%5Bid%5D/page.tsx#L1) | - |
| 111 | `NEXT-CLIENT-001` | [src/app/subject/\[id\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/subject/%5Bid%5D/page.tsx#L1) | - |
| 112 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 113 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/next.config.js#L1) | Unresolved configuration field distDir |
| 114 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/next.config.js#L1) | Unresolved configuration field basePath |
| 115 | `NEXT-FETCH-001` | [src/app/admin/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/page.tsx#L1) | - |
| 116 | `NEXT-FETCH-001` | [src/app/auth/newUser/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/newUser/page.tsx#L1) | - |
| 117 | `NEXT-FETCH-001` | [src/app/calender/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/calender/page.tsx#L1) | - |
| 118 | `NEXT-FETCH-001` | [src/app/club/\[slug\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/club/%5Bslug%5D/page.tsx#L1) | - |
| 119 | `NEXT-FETCH-001` | [src/app/events/\[id\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/events/%5Bid%5D/page.tsx#L1) | - |
| 120 | `NEXT-FETCH-001` | [src/app/events/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/events/page.tsx#L1) | - |
| 121 | `NEXT-FETCH-001` | [src/app/home/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/home/page.tsx#L1) | - |
| 122 | `NEXT-FETCH-001` | [src/app/hostel/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/hostel/page.tsx#L1) | - |
| 123 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/layout.tsx#L1) | - |
| 124 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/page.tsx#L1) | - |
| 125 | `NEXT-FETCH-001` | [src/app/studymaterial/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/studymaterial/page.tsx#L1) | - |
| 126 | `NEXT-GROUP-001` | [src/app/admin/Lost/add/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/add/page.tsx#L1) | - |
| 127 | `NEXT-GROUP-001` | [src/app/admin/Lost/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/page.tsx#L1) | - |
| 128 | `NEXT-GROUP-001` | [src/app/admin/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/page.tsx#L1) | - |
| 129 | `NEXT-GROUP-001` | [src/app/attendance/calendar/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/calendar/page.tsx#L1) | - |
| 130 | `NEXT-GROUP-001` | [src/app/attendance/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/page.tsx#L1) | - |
| 131 | `NEXT-GROUP-001` | [src/app/auth/newUser/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/newUser/page.tsx#L1) | - |
| 132 | `NEXT-GROUP-001` | [src/app/auth/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/page.tsx#L1) | - |
| 133 | `NEXT-GROUP-001` | [src/app/bus/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/bus/page.tsx#L1) | - |
| 134 | `NEXT-GROUP-001` | [src/app/calender/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/calender/page.tsx#L1) | - |
| 135 | `NEXT-GROUP-001` | [src/app/club/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/club/page.tsx#L1) | - |
| 136 | `NEXT-GROUP-001` | [src/app/collegeevent/addEvent/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/collegeevent/addEvent/page.tsx#L1) | - |
| 137 | `NEXT-GROUP-001` | [src/app/collegeevent/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/collegeevent/page.tsx#L1) | - |
| 138 | `NEXT-GROUP-001` | [src/app/complaint/new/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/complaint/new/page.tsx#L1) | - |
| 139 | `NEXT-GROUP-001` | [src/app/complaint/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/complaint/page.tsx#L1) | - |
| 140 | `NEXT-GROUP-001` | [src/app/events/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/events/page.tsx#L1) | - |
| 141 | `NEXT-GROUP-001` | [src/app/expense/montly/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/expense/montly/page.tsx#L1) | - |
| 142 | `NEXT-GROUP-001` | [src/app/expense/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/expense/page.tsx#L1) | - |
| 143 | `NEXT-GROUP-001` | [src/app/floor/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/floor/page.tsx#L1) | - |
| 144 | `NEXT-GROUP-001` | [src/app/home/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/home/page.tsx#L1) | - |
| 145 | `NEXT-GROUP-001` | [src/app/hostel/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/hostel/page.tsx#L1) | - |
| 146 | `NEXT-GROUP-001` | [src/app/lost/add/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/lost/add/page.tsx#L1) | - |
| 147 | `NEXT-GROUP-001` | [src/app/lost/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/lost/page.tsx#L1) | - |
| 148 | `NEXT-GROUP-001` | [src/app/map/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/map/page.tsx#L1) | - |
| 149 | `NEXT-GROUP-001` | [src/app/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/page.tsx#L1) | - |
| 150 | `NEXT-GROUP-001` | [src/app/profile/editProfile/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/profile/editProfile/page.tsx#L1) | - |
| 151 | `NEXT-GROUP-001` | [src/app/profile/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/profile/page.tsx#L1) | - |
| 152 | `NEXT-GROUP-001` | [src/app/sidebar/bugandfeature/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/bugandfeature/page.tsx#L1) | - |
| 153 | `NEXT-GROUP-001` | [src/app/sidebar/pwa-install/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/pwa-install/page.tsx#L1) | - |
| 154 | `NEXT-GROUP-001` | [src/app/sidebar/terms/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/terms/page.tsx#L1) | - |
| 155 | `NEXT-GROUP-001` | [src/app/sidebar/userguide/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/userguide/page.tsx#L1) | - |
| 156 | `NEXT-GROUP-001` | [src/app/studymaterial/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/studymaterial/page.tsx#L1) | - |
| 157 | `NEXT-HANDLER-001` | [src/app/api/complaints/route.ts:8](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/complaints/route.ts#L8) | Unresolved result for GET |
| 158 | `NEXT-HANDLER-001` | [src/app/api/complaints/route.ts:11](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/complaints/route.ts#L11) | Unresolved result flow for POST |
| 159 | `NEXT-HANDLER-001` | [src/app/api/events/\[id\]/route.ts:38](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/events/%5Bid%5D/route.ts#L38) | Unresolved result flow for GET |
| 160 | `NEXT-HANDLER-001` | [src/app/api/events/route.ts:27](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/events/route.ts#L27) | Unresolved result flow for GET |
| 161 | `NEXT-HANDLER-001` | [src/app/api/og/route.tsx:5](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/og/route.tsx#L5) | Unresolved result flow for GET |
| 162 | `NEXT-HANDLER-001` | [src/app/api/set-auth-cookie/route.ts:19](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/set-auth-cookie/route.ts#L19) | Unresolved result flow for POST |
| 163 | `NEXT-LAYOUT-001` | [src/app/layout.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/layout.tsx#L1) | - |
| 164 | `NEXT-LINK-001` | [src/components/Sidebar.tsx:42](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/Sidebar.tsx#L42) | Cannot verify next/link#default href, as |
| 165 | `NEXT-LINK-001` | [src/components/bottomNavbar.tsx:34](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/bottomNavbar.tsx#L34) | Cannot verify next/link#default href, as |
| 166 | `NEXT-LINK-001` | [src/components/map/floorButton.tsx:23](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/map/floorButton.tsx#L23) | Cannot verify next/link#default href, as |
| 167 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/next.config.js#L1) | Unresolved configuration combination |
| 168 | `NEXT-META-001` | [src/app/admin/Lost/add/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/add/page.tsx#L1) | - |
| 169 | `NEXT-META-001` | [src/app/admin/Lost/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/page.tsx#L1) | - |
| 170 | `NEXT-META-001` | [src/app/admin/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/page.tsx#L1) | - |
| 171 | `NEXT-META-001` | [src/app/attendance/calendar/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/calendar/page.tsx#L1) | - |
| 172 | `NEXT-META-001` | [src/app/attendance/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/attendance/page.tsx#L1) | - |
| 173 | `NEXT-META-001` | [src/app/auth/newUser/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/newUser/page.tsx#L1) | - |
| 174 | `NEXT-META-001` | [src/app/auth/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/page.tsx#L1) | - |
| 175 | `NEXT-META-001` | [src/app/bus/\[busNumber\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/bus/%5BbusNumber%5D/page.tsx#L1) | - |
| 176 | `NEXT-META-001` | [src/app/bus/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/bus/page.tsx#L1) | - |
| 177 | `NEXT-META-001` | [src/app/calender/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/calender/page.tsx#L1) | - |
| 178 | `NEXT-META-001` | [src/app/club/\[slug\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/club/%5Bslug%5D/page.tsx#L1) | - |
| 179 | `NEXT-META-001` | [src/app/club/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/club/page.tsx#L1) | - |
| 180 | `NEXT-META-001` | [src/app/collegeevent/addEvent/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/collegeevent/addEvent/page.tsx#L1) | - |
| 181 | `NEXT-META-001` | [src/app/collegeevent/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/collegeevent/page.tsx#L1) | - |
| 182 | `NEXT-META-001` | [src/app/complaint/new/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/complaint/new/page.tsx#L1) | - |
| 183 | `NEXT-META-001` | [src/app/complaint/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/complaint/page.tsx#L1) | - |
| 184 | `NEXT-META-001` | [src/app/events/\[id\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/events/%5Bid%5D/page.tsx#L1) | - |
| 185 | `NEXT-META-001` | [src/app/events/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/events/page.tsx#L1) | - |
| 186 | `NEXT-META-001` | [src/app/expense/montly/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/expense/montly/page.tsx#L1) | - |
| 187 | `NEXT-META-001` | [src/app/expense/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/expense/page.tsx#L1) | - |
| 188 | `NEXT-META-001` | [src/app/floor/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/floor/page.tsx#L1) | - |
| 189 | `NEXT-META-001` | [src/app/home/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/home/page.tsx#L1) | - |
| 190 | `NEXT-META-001` | [src/app/hostel/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/hostel/page.tsx#L1) | - |
| 191 | `NEXT-META-001` | [src/app/layout.tsx:12](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/layout.tsx#L12) | - |
| 192 | `NEXT-META-001` | [src/app/lost/add/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/lost/add/page.tsx#L1) | - |
| 193 | `NEXT-META-001` | [src/app/lost/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/lost/page.tsx#L1) | - |
| 194 | `NEXT-META-001` | [src/app/map/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/map/page.tsx#L1) | - |
| 195 | `NEXT-META-001` | [src/app/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/page.tsx#L1) | - |
| 196 | `NEXT-META-001` | [src/app/profile/editProfile/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/profile/editProfile/page.tsx#L1) | - |
| 197 | `NEXT-META-001` | [src/app/profile/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/profile/page.tsx#L1) | - |
| 198 | `NEXT-META-001` | [src/app/sidebar/bugandfeature/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/bugandfeature/page.tsx#L1) | - |
| 199 | `NEXT-META-001` | [src/app/sidebar/pwa-install/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/pwa-install/page.tsx#L1) | - |
| 200 | `NEXT-META-001` | [src/app/sidebar/terms/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/terms/page.tsx#L1) | - |
| 201 | `NEXT-META-001` | [src/app/sidebar/userguide/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sidebar/userguide/page.tsx#L1) | - |
| 202 | `NEXT-META-001` | [src/app/studymaterial/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/studymaterial/page.tsx#L1) | - |
| 203 | `NEXT-META-001` | [src/app/subject/\[id\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/subject/%5Bid%5D/page.tsx#L1) | - |
| 204 | `NEXT-RSC-001` | [src/app/admin/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/page.tsx#L1) | - |
| 205 | `NEXT-RSC-001` | [src/app/api/complaints/route.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/complaints/route.ts#L1) | - |
| 206 | `NEXT-RSC-001` | [src/app/api/events/\[id\]/route.ts:3](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/events/%5Bid%5D/route.ts#L3) | - |
| 207 | `NEXT-RSC-001` | [src/app/api/events/route.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/events/route.ts#L1) | - |
| 208 | `NEXT-RSC-001` | [src/app/api/og/route.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/og/route.tsx#L1) | - |
| 209 | `NEXT-RSC-001` | [src/app/api/set-auth-cookie/route.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/set-auth-cookie/route.ts#L1) | - |
| 210 | `NEXT-RSC-001` | [src/app/auth/newUser/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/newUser/page.tsx#L1) | - |
| 211 | `NEXT-RSC-001` | [src/app/calender/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/calender/page.tsx#L1) | - |
| 212 | `NEXT-RSC-001` | [src/app/club/\[slug\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/club/%5Bslug%5D/page.tsx#L1) | - |
| 213 | `NEXT-RSC-001` | [src/app/events/\[id\]/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/events/%5Bid%5D/page.tsx#L1) | - |
| 214 | `NEXT-RSC-001` | [src/app/events/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/events/page.tsx#L1) | - |
| 215 | `NEXT-RSC-001` | [src/app/home/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/home/page.tsx#L1) | - |
| 216 | `NEXT-RSC-001` | [src/app/hostel/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/hostel/page.tsx#L1) | - |
| 217 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/layout.tsx#L1) | - |
| 218 | `NEXT-RSC-001` | [src/app/manifest.ts:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/manifest.ts#L2) | - |
| 219 | `NEXT-RSC-001` | [src/app/opengraph-image.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/opengraph-image.tsx#L1) | - |
| 220 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/page.tsx#L1) | - |
| 221 | `NEXT-RSC-001` | [src/app/robots.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/robots.ts#L1) | - |
| 222 | `NEXT-RSC-001` | [src/app/sitemap.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/sitemap.ts#L1) | - |
| 223 | `NEXT-RSC-001` | [src/app/studymaterial/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/studymaterial/page.tsx#L1) | - |
| 224 | `NEXT-RSC-001` | [src/app/studymaterial/pages/sem.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/studymaterial/pages/sem.tsx#L1) | - |
| 225 | `NEXT-RSC-001` | [src/components/seo/JsonLd.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/components/seo/JsonLd.tsx#L1) | - |
| 226 | `NEXT-RSC-001` | [src/data/club.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/data/club.ts#L1) | - |
| 227 | `NEXT-RSC-001` | [src/data/events.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/data/events.ts#L1) | - |
| 228 | `NEXT-RSC-001` | [src/data/study.ts:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/data/study.ts#L1) | - |
| 229 | `NEXT-RSC-001` | [src/lib/db.ts:2](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/lib/db.ts#L2) | - |
| 230 | `NEXT-RUNTIME-001` | [src/app/api/complaints/route.ts:7](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/complaints/route.ts#L7) | Unresolved entry mode |
| 231 | `NEXT-RUNTIME-001` | [src/app/api/complaints/route.ts:11](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/complaints/route.ts#L11) | Unresolved entry mode |
| 232 | `NEXT-RUNTIME-001` | [src/app/api/og/route.tsx:5](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/og/route.tsx#L5) | Unresolved entry mode |
| 233 | `NEXT-RUNTIME-001` | [src/app/api/set-auth-cookie/route.ts:19](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/api/set-auth-cookie/route.ts#L19) | Unresolved entry mode |
| 234 | `NEXT-SCRIPT-001` | [src/app/admin/Lost/add/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/Lost/add/page.tsx#L1) | - |
| 235 | `NEXT-SCRIPT-001` | [src/app/admin/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/admin/page.tsx#L1) | - |
| 236 | `NEXT-SCRIPT-001` | [src/app/auth/newUser/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/auth/newUser/page.tsx#L1) | - |
| 237 | `NEXT-SCRIPT-001` | [src/app/calender/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/calender/page.tsx#L1) | - |
| 238 | `NEXT-SCRIPT-001` | [src/app/hostel/page.tsx:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/src/app/hostel/page.tsx#L1) | - |
| 239 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/next.config.js#L1) | Unresolved configuration field target |
| 240 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/CodeCompasss/campus-student-app/blob/64a86440bdf5a0947cf764691b5b5781b60d2063/next.config.js#L1) | Unresolved configuration field transpilePackages |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.9 | 0 | 16 | 219 | 506 |
| `@testing-library/react` | 16.3.0 | 0 | 123 | 0 | 41 |
| `react` | 19.2.3 | 0 | 45 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 6 | 21 | 0 |
| `pg` | 8.16.3 | 0 | 12 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **202** | **240** | **547** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 6 | 12 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 3 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 2 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 4 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 175 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 40 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 175 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 50 | 22 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 11 | 25 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 31 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 1 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 15 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 36 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 26 | 25 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 4 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 41 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 5 | 30 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`PG-012`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L26-L28) | 0 | 3 | 0 | 0 |
| [`PG-017`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L238) | 0 | 3 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 3 | 0 | 0 |
| [`PG-023`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L369-L380) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 17 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 23 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 41 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 41 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 41 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 41 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 9 bundled or binary files were left out.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fortawesome/fontawesome-svg-core`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`, `@headlessui/react`, `@heroicons/react`, `@opennextjs/cloudflare`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/jest`, `@types/node`, `@types/papaparse`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/react-fontawesome`, `chart.js`, `firebase`, `firebase-admin`, `framer-motion`, `iconsax-react`, `idb`, `jest`, `jest-environment-jsdom`, `lucide-react`, `next-pwa`, `nextjs-google-analytics`, `papaparse`, `postcss`, `react-chartjs-2`, `react-hot-toast`, `react-router-dom`, `sharp`, `ts-node`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CodeCompasss/campus-student-app.git
cd campus-student-app
git checkout 64a86440bdf5a0947cf764691b5b5781b60d2063
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
