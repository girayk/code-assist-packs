# TVRCloud/unitide

The scan reported no problems. 210 of the 2,355 checks stayed open.

| | |
|---|---|
| Project | [TVRCloud/unitide](https://github.com/TVRCloud/unitide) |
| Commit | [`aa5ae36`](https://github.com/TVRCloud/unitide/tree/aa5ae360098cdab4260100357659663592a4bb54) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 251 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,355 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 934 | The code follows the rule |
| Open | 210 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,211 | The rule does not concern this place or the installed version |
| **Total** | **2,355** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TVRCloud__unitide.csv](TVRCloud__unitide.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 87 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 57 | Another function builds it. |
| The call cannot be followed | 53 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| **Total** | **210** | |

<details>
<summary>All 210 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:395](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L395) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:403](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L403) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:478](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L478) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:577](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L577) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:618](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L618) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:660](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L660) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:661](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L661) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:722](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L722) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:726](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L726) | Unresolved argument of date-fns#format |
| 10 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:727](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L727) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [components/calendar/CalenderMain.tsx:773](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L773) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [components/calendar/EventDetailSheet.tsx:213](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/EventDetailSheet.tsx#L213) | Unresolved argument of date-fns#format |
| 13 | `DATEFNS-008` | [components/calendar/EventDetailSheet.tsx:217](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/EventDetailSheet.tsx#L217) | A condition decides whether date-fns#format runs |
| 14 | `DATEFNS-008` | [components/ui/date-picker.tsx:76](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/ui/date-picker.tsx#L76) | A condition decides whether date-fns#format runs |
| 15 | `DATEFNS-008` | [utils/calender.ts:66](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L66) | Unresolved argument of date-fns#format |
| 16 | `DATEFNS-008` | [utils/calender.ts:66](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L66) | Unresolved argument of date-fns#format |
| 17 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:107](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L107) | Unresolved argument of date-fns#parseISO |
| 18 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:107](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L107) | Unresolved argument of date-fns#parseISO |
| 19 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:114](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L114) | Unresolved argument of date-fns#parseISO |
| 20 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:114](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L114) | Unresolved argument of date-fns#parseISO |
| 21 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:152](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L152) | Unresolved argument of date-fns#parseISO |
| 22 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:153](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L153) | Unresolved argument of date-fns#parseISO |
| 23 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:220](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L220) | Unresolved argument of date-fns#parseISO |
| 24 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:221](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L221) | Unresolved argument of date-fns#parseISO |
| 25 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:360](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L360) | Unresolved argument of date-fns#parseISO |
| 26 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:361](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L361) | Unresolved argument of date-fns#parseISO |
| 27 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:367](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L367) | Unresolved argument of date-fns#parseISO |
| 28 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:367](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L367) | Unresolved argument of date-fns#parseISO |
| 29 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:372](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L372) | Unresolved argument of date-fns#parseISO |
| 30 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:372](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L372) | Unresolved argument of date-fns#parseISO |
| 31 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:423](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L423) | A condition decides whether date-fns#parseISO runs |
| 32 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:424](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L424) | A condition decides whether date-fns#parseISO runs |
| 33 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:484](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L484) | Unresolved argument of date-fns#parseISO |
| 34 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:485](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L485) | A condition decides whether date-fns#parseISO runs |
| 35 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:554](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L554) | Unresolved argument of date-fns#parseISO |
| 36 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:555](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L555) | Unresolved argument of date-fns#parseISO |
| 37 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:561](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L561) | Unresolved argument of date-fns#parseISO |
| 38 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:561](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L561) | Unresolved argument of date-fns#parseISO |
| 39 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:566](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L566) | Unresolved argument of date-fns#parseISO |
| 40 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:566](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L566) | Unresolved argument of date-fns#parseISO |
| 41 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:660](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L660) | A condition decides whether date-fns#parseISO runs |
| 42 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:661](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L661) | A condition decides whether date-fns#parseISO runs |
| 43 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:690](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L690) | Unresolved argument of date-fns#parseISO |
| 44 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:690](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L690) | Unresolved argument of date-fns#parseISO |
| 45 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:722](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L722) | Unresolved argument of date-fns#parseISO |
| 46 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:726](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L726) | Unresolved argument of date-fns#parseISO |
| 47 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:727](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L727) | Unresolved argument of date-fns#parseISO |
| 48 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:763](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L763) | Unresolved argument of date-fns#parseISO |
| 49 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:788](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L788) | Unresolved argument of date-fns#parseISO |
| 50 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:875](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L875) | Unresolved argument of date-fns#parseISO |
| 51 | `DATEFNS-009` | [components/calendar/CalenderMain.tsx:876](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L876) | Unresolved argument of date-fns#parseISO |
| 52 | `DATEFNS-009` | [components/calendar/EventDetailSheet.tsx:137](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/EventDetailSheet.tsx#L137) | Unresolved argument of date-fns#parseISO |
| 53 | `DATEFNS-009` | [components/calendar/EventDetailSheet.tsx:139](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/EventDetailSheet.tsx#L139) | Unresolved argument of date-fns#parseISO |
| 54 | `DATEFNS-009` | [components/calendar/EventDetailSheet.tsx:174](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/EventDetailSheet.tsx#L174) | Unresolved argument of date-fns#parseISO |
| 55 | `DATEFNS-009` | [components/calendar/EventDetailSheet.tsx:175](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/EventDetailSheet.tsx#L175) | Unresolved argument of date-fns#parseISO |
| 56 | `DATEFNS-009` | [utils/calender.ts:110](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L110) | Unresolved argument of date-fns#parseISO |
| 57 | `DATEFNS-009` | [utils/calender.ts:111](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L111) | Unresolved argument of date-fns#parseISO |
| 58 | `DATEFNS-009` | [utils/calender.ts:119](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L119) | Unresolved argument of date-fns#parseISO |
| 59 | `DATEFNS-009` | [utils/calender.ts:119](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L119) | Unresolved argument of date-fns#parseISO |
| 60 | `DATEFNS-009` | [utils/calender.ts:124](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L124) | Unresolved argument of date-fns#parseISO |
| 61 | `DATEFNS-009` | [utils/calender.ts:129](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L129) | Unresolved argument of date-fns#parseISO |
| 62 | `DATEFNS-009` | [utils/calender.ts:151](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L151) | Unresolved argument of date-fns#parseISO |
| 63 | `DATEFNS-009` | [utils/calender.ts:191](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L191) | Unresolved argument of date-fns#parseISO |
| 64 | `DATEFNS-009` | [utils/calender.ts:192](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L192) | Unresolved argument of date-fns#parseISO |
| 65 | `DATEFNS-009` | [utils/calender.ts:270](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L270) | Unresolved argument of date-fns#parseISO |
| 66 | `DATEFNS-009` | [utils/calender.ts:271](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L271) | Unresolved argument of date-fns#parseISO |
| 67 | `DATEFNS-009` | [utils/calender.ts:274](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L274) | Unresolved argument of date-fns#parseISO |
| 68 | `DATEFNS-009` | [utils/calender.ts:275](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L275) | Unresolved argument of date-fns#parseISO |
| 69 | `DATEFNS-009` | [utils/calender.ts:279](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L279) | A condition decides whether date-fns#parseISO runs |
| 70 | `DATEFNS-009` | [utils/calender.ts:279](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L279) | A condition decides whether date-fns#parseISO runs |
| 71 | `DATEFNS-009` | [utils/calender.ts:284](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L284) | Unresolved argument of date-fns#parseISO |
| 72 | `DATEFNS-009` | [utils/calender.ts:284](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L284) | Unresolved argument of date-fns#parseISO |
| 73 | `DATEFNS-009` | [utils/calender.ts:289](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L289) | Unresolved argument of date-fns#parseISO |
| 74 | `DATEFNS-009` | [utils/calender.ts:290](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L290) | Unresolved argument of date-fns#parseISO |
| 75 | `DATEFNS-009` | [utils/calender.ts:328](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L328) | Unresolved argument of date-fns#parseISO |
| 76 | `DATEFNS-009` | [utils/calender.ts:329](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L329) | Unresolved argument of date-fns#parseISO |
| 77 | `DATEFNS-009` | [utils/calender.ts:341](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L341) | Unresolved argument of date-fns#parseISO |
| 78 | `DATEFNS-009` | [utils/calender.ts:341](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L341) | Unresolved argument of date-fns#parseISO |
| 79 | `DATEFNS-010` | [components/calendar/CalenderMain.tsx:355](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/calendar/CalenderMain.tsx#L355) | Unresolved argument of date-fns#addDays |
| 80 | `DATEFNS-012` | [utils/calender.ts:263](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L263) | Cannot verify date-fns#eachDayOfInterval start, end |
| 81 | `DATEFNS-012` | [utils/calender.ts:291](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/utils/calender.ts#L291) | Cannot verify date-fns#eachDayOfInterval start, end |
| 82 | `DATEFNS-015` | [components/dashboard/DashboardMain.tsx:488](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/dashboard/DashboardMain.tsx#L488) | Unresolved argument of date-fns#formatDistanceToNow |
| 83 | `MONGOOSE-005` | [lib/mongodb.ts:27](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/lib/mongodb.ts#L27) | A condition decides whether mongoose#default.connect runs |
| 84 | `MONGOOSE-012` | [lib/mongodb.ts:27](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/lib/mongodb.ts#L27) | A condition decides whether mongoose#default.connect runs |
| 85 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry GET |
| 86 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry POST |
| 87 | `NEXT-HANDLER-001` | [app/api/auth/forgot-password/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/auth/forgot-password/route.ts#L6) | Unresolved result flow for POST |
| 88 | `NEXT-HANDLER-001` | [app/api/auth/reset-password/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/auth/reset-password/route.ts#L6) | Unresolved result flow for POST |
| 89 | `NEXT-HANDLER-001` | [app/api/chats/\[id\]/messages/route.ts:11](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/chats/%5Bid%5D/messages/route.ts#L11) | Unresolved result flow for GET |
| 90 | `NEXT-HANDLER-001` | [app/api/chats/\[id\]/messages/route.ts:220](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/chats/%5Bid%5D/messages/route.ts#L220) | Unresolved result flow for POST |
| 91 | `NEXT-HANDLER-001` | [app/api/chats/\[id\]/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/chats/%5Bid%5D/route.ts#L7) | Unresolved result flow for GET |
| 92 | `NEXT-HANDLER-001` | [app/api/chats/private/route.ts:8](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/chats/private/route.ts#L8) | Unresolved result flow for POST |
| 93 | `NEXT-HANDLER-001` | [app/api/chats/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/chats/route.ts#L7) | Unresolved result flow for GET |
| 94 | `NEXT-HANDLER-001` | [app/api/events/\[id\]/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/events/%5Bid%5D/route.ts#L7) | Unresolved result flow for PATCH |
| 95 | `NEXT-HANDLER-001` | [app/api/events/\[id\]/route.ts:46](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/events/%5Bid%5D/route.ts#L46) | Unresolved result flow for DELETE |
| 96 | `NEXT-HANDLER-001` | [app/api/events/route.ts:8](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/events/route.ts#L8) | Unresolved result flow for GET |
| 97 | `NEXT-HANDLER-001` | [app/api/events/route.ts:85](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/events/route.ts#L85) | Unresolved result flow for POST |
| 98 | `NEXT-HANDLER-001` | [app/api/log/\[id\]/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/log/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 99 | `NEXT-HANDLER-001` | [app/api/log/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/log/route.ts#L7) | Unresolved result flow for GET |
| 100 | `NEXT-HANDLER-001` | [app/api/me/password/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/me/password/route.ts#L7) | Unresolved result flow for PATCH |
| 101 | `NEXT-HANDLER-001` | [app/api/me/preferences/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/me/preferences/route.ts#L6) | Unresolved result flow for GET |
| 102 | `NEXT-HANDLER-001` | [app/api/me/preferences/route.ts:35](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/me/preferences/route.ts#L35) | Unresolved result flow for PATCH |
| 103 | `NEXT-HANDLER-001` | [app/api/me/route.ts:8](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/me/route.ts#L8) | Unresolved result flow for GET |
| 104 | `NEXT-HANDLER-001` | [app/api/me/route.ts:30](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/me/route.ts#L30) | Unresolved result flow for PATCH |
| 105 | `NEXT-HANDLER-001` | [app/api/notifications/\[id\]/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/%5Bid%5D/route.ts#L7) | Unresolved result flow for GET |
| 106 | `NEXT-HANDLER-001` | [app/api/notifications/list/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/list/route.ts#L7) | Unresolved result flow for GET |
| 107 | `NEXT-HANDLER-001` | [app/api/notifications/read/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/read/route.ts#L6) | Unresolved result flow for POST |
| 108 | `NEXT-HANDLER-001` | [app/api/notifications/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/route.ts#L7) | Unresolved result flow for GET |
| 109 | `NEXT-HANDLER-001` | [app/api/notifications/route.ts:73](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/route.ts#L73) | Unresolved result flow for POST |
| 110 | `NEXT-HANDLER-001` | [app/api/notifications/stream/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/stream/route.ts#L6) | Unresolved result flow for GET |
| 111 | `NEXT-HANDLER-001` | [app/api/projects/\[id\]/route.ts:8](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/projects/%5Bid%5D/route.ts#L8) | Unresolved result flow for GET |
| 112 | `NEXT-HANDLER-001` | [app/api/projects/\[id\]/route.ts:92](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/projects/%5Bid%5D/route.ts#L92) | Unresolved result flow for DELETE |
| 113 | `NEXT-HANDLER-001` | [app/api/projects/route.ts:28](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/projects/route.ts#L28) | Unresolved result flow for GET |
| 114 | `NEXT-HANDLER-001` | [app/api/projects/route.ts:114](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/projects/route.ts#L114) | Unresolved result flow for POST |
| 115 | `NEXT-HANDLER-001` | [app/api/session/\[id\]/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/session/%5Bid%5D/route.ts#L6) | Unresolved result flow for DELETE |
| 116 | `NEXT-HANDLER-001` | [app/api/session/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/session/route.ts#L6) | Unresolved result flow for GET |
| 117 | `NEXT-HANDLER-001` | [app/api/task/\[id\]/assignees/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/%5Bid%5D/assignees/route.ts#L7) | Unresolved result flow for PATCH |
| 118 | `NEXT-HANDLER-001` | [app/api/task/\[id\]/route.ts:9](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/%5Bid%5D/route.ts#L9) | Unresolved result flow for GET |
| 119 | `NEXT-HANDLER-001` | [app/api/task/\[id\]/route.ts:215](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/%5Bid%5D/route.ts#L215) | Unresolved result flow for PATCH |
| 120 | `NEXT-HANDLER-001` | [app/api/task/\[id\]/route.ts:254](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/%5Bid%5D/route.ts#L254) | Unresolved result flow for DELETE |
| 121 | `NEXT-HANDLER-001` | [app/api/task/route.ts:9](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/route.ts#L9) | Unresolved result flow for GET |
| 122 | `NEXT-HANDLER-001` | [app/api/task/route.ts:123](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/route.ts#L123) | Unresolved result flow for POST |
| 123 | `NEXT-HANDLER-001` | [app/api/task/stats/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/stats/route.ts#L6) | Unresolved result flow for GET |
| 124 | `NEXT-HANDLER-001` | [app/api/task/tags/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/tags/route.ts#L6) | Unresolved result flow for GET |
| 125 | `NEXT-HANDLER-001` | [app/api/task/tags/route.ts:32](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/tags/route.ts#L32) | Unresolved result flow for PATCH |
| 126 | `NEXT-HANDLER-001` | [app/api/task/tags/route.ts:63](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/tags/route.ts#L63) | Unresolved result flow for DELETE |
| 127 | `NEXT-HANDLER-001` | [app/api/task/timelogs/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/timelogs/route.ts#L7) | Unresolved result flow for GET |
| 128 | `NEXT-HANDLER-001` | [app/api/teams/\[id\]/route.ts:9](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/teams/%5Bid%5D/route.ts#L9) | Unresolved result flow for GET |
| 129 | `NEXT-HANDLER-001` | [app/api/teams/\[id\]/route.ts:84](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/teams/%5Bid%5D/route.ts#L84) | Unresolved result flow for PATCH |
| 130 | `NEXT-HANDLER-001` | [app/api/teams/\[id\]/route.ts:141](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/teams/%5Bid%5D/route.ts#L141) | Unresolved result flow for DELETE |
| 131 | `NEXT-HANDLER-001` | [app/api/teams/route.ts:11](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/teams/route.ts#L11) | Unresolved result flow for GET |
| 132 | `NEXT-HANDLER-001` | [app/api/teams/route.ts:101](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/teams/route.ts#L101) | Unresolved result flow for POST |
| 133 | `NEXT-HANDLER-001` | [app/api/users/\[id\]/route.ts:9](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/users/%5Bid%5D/route.ts#L9) | Unresolved result flow for GET |
| 134 | `NEXT-HANDLER-001` | [app/api/users/\[id\]/route.ts:121](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/users/%5Bid%5D/route.ts#L121) | Unresolved result flow for PATCH |
| 135 | `NEXT-HANDLER-001` | [app/api/users/route.ts:9](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/users/route.ts#L9) | Unresolved result flow for GET |
| 136 | `NEXT-HANDLER-001` | [app/api/users/route.ts:44](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/users/route.ts#L44) | Unresolved result flow for POST |
| 137 | `NEXT-HANDLER-001` | [app/api/utils/sign-url/route.ts:4](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/utils/sign-url/route.ts#L4) | Unresolved result flow for GET |
| 138 | `NEXT-HANDLER-001` | [app/api/workspace/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/workspace/route.ts#L6) | Unresolved result flow for GET |
| 139 | `NEXT-HANDLER-001` | [app/api/workspace/route.ts:27](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/workspace/route.ts#L27) | Unresolved result flow for PATCH |
| 140 | `NEXT-IMAGE-001` | [components/profile/EditProfile.tsx:144](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/profile/EditProfile.tsx#L144) | Cannot verify next/image#default width, height |
| 141 | `NEXT-IMAGE-001` | [components/ui/supabase-image.tsx:18](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/ui/supabase-image.tsx#L18) | Cannot verify next/image#default width, height |
| 142 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry GET |
| 143 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry POST |
| 144 | `NEXT-ISR-001` | [app/api/auth/forgot-password/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/auth/forgot-password/route.ts#L6) | Unsupported invocation path |
| 145 | `NEXT-ISR-001` | [app/api/auth/reset-password/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/auth/reset-password/route.ts#L6) | Unsupported invocation path |
| 146 | `NEXT-ISR-001` | [app/api/chats/\[id\]/messages/route.ts:11](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/chats/%5Bid%5D/messages/route.ts#L11) | Unsupported invocation path |
| 147 | `NEXT-ISR-001` | [app/api/chats/\[id\]/messages/route.ts:220](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/chats/%5Bid%5D/messages/route.ts#L220) | Unsupported invocation path |
| 148 | `NEXT-ISR-001` | [app/api/chats/\[id\]/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/chats/%5Bid%5D/route.ts#L7) | Unsupported invocation path |
| 149 | `NEXT-ISR-001` | [app/api/chats/private/route.ts:8](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/chats/private/route.ts#L8) | Unsupported invocation path |
| 150 | `NEXT-ISR-001` | [app/api/chats/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/chats/route.ts#L7) | Unsupported invocation path |
| 151 | `NEXT-ISR-001` | [app/api/events/\[id\]/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/events/%5Bid%5D/route.ts#L7) | Unsupported invocation path |
| 152 | `NEXT-ISR-001` | [app/api/events/\[id\]/route.ts:46](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/events/%5Bid%5D/route.ts#L46) | Unsupported invocation path |
| 153 | `NEXT-ISR-001` | [app/api/events/route.ts:8](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/events/route.ts#L8) | Unsupported invocation path |
| 154 | `NEXT-ISR-001` | [app/api/events/route.ts:85](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/events/route.ts#L85) | Unsupported invocation path |
| 155 | `NEXT-ISR-001` | [app/api/log/\[id\]/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/log/%5Bid%5D/route.ts#L6) | Unsupported invocation path |
| 156 | `NEXT-ISR-001` | [app/api/log/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/log/route.ts#L7) | Unsupported invocation path |
| 157 | `NEXT-ISR-001` | [app/api/me/password/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/me/password/route.ts#L7) | Unsupported invocation path |
| 158 | `NEXT-ISR-001` | [app/api/me/preferences/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/me/preferences/route.ts#L6) | Unsupported invocation path |
| 159 | `NEXT-ISR-001` | [app/api/me/preferences/route.ts:35](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/me/preferences/route.ts#L35) | Unsupported invocation path |
| 160 | `NEXT-ISR-001` | [app/api/me/route.ts:8](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/me/route.ts#L8) | Unsupported invocation path |
| 161 | `NEXT-ISR-001` | [app/api/me/route.ts:30](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/me/route.ts#L30) | Unsupported invocation path |
| 162 | `NEXT-ISR-001` | [app/api/notifications/\[id\]/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/%5Bid%5D/route.ts#L7) | Unsupported invocation path |
| 163 | `NEXT-ISR-001` | [app/api/notifications/list/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/list/route.ts#L7) | Unsupported invocation path |
| 164 | `NEXT-ISR-001` | [app/api/notifications/read/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/read/route.ts#L6) | Unsupported invocation path |
| 165 | `NEXT-ISR-001` | [app/api/notifications/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/route.ts#L7) | Unsupported invocation path |
| 166 | `NEXT-ISR-001` | [app/api/notifications/route.ts:73](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/route.ts#L73) | Unsupported invocation path |
| 167 | `NEXT-ISR-001` | [app/api/notifications/stream/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/notifications/stream/route.ts#L6) | Unresolved invocation target |
| 168 | `NEXT-ISR-001` | [app/api/projects/\[id\]/route.ts:8](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/projects/%5Bid%5D/route.ts#L8) | Unsupported invocation path |
| 169 | `NEXT-ISR-001` | [app/api/projects/\[id\]/route.ts:92](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/projects/%5Bid%5D/route.ts#L92) | Unsupported invocation path |
| 170 | `NEXT-ISR-001` | [app/api/projects/route.ts:28](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/projects/route.ts#L28) | Unsupported invocation path |
| 171 | `NEXT-ISR-001` | [app/api/projects/route.ts:114](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/projects/route.ts#L114) | Unsupported invocation path |
| 172 | `NEXT-ISR-001` | [app/api/session/\[id\]/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/session/%5Bid%5D/route.ts#L6) | Unsupported invocation path |
| 173 | `NEXT-ISR-001` | [app/api/session/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/session/route.ts#L6) | Unsupported invocation path |
| 174 | `NEXT-ISR-001` | [app/api/task/\[id\]/assignees/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/%5Bid%5D/assignees/route.ts#L7) | Unsupported invocation path |
| 175 | `NEXT-ISR-001` | [app/api/task/\[id\]/route.ts:9](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/%5Bid%5D/route.ts#L9) | Unsupported invocation path |
| 176 | `NEXT-ISR-001` | [app/api/task/\[id\]/route.ts:215](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/%5Bid%5D/route.ts#L215) | Unsupported invocation path |
| 177 | `NEXT-ISR-001` | [app/api/task/\[id\]/route.ts:254](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/%5Bid%5D/route.ts#L254) | Unsupported invocation path |
| 178 | `NEXT-ISR-001` | [app/api/task/route.ts:9](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/route.ts#L9) | Unsupported invocation path |
| 179 | `NEXT-ISR-001` | [app/api/task/route.ts:123](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/route.ts#L123) | Unsupported invocation path |
| 180 | `NEXT-ISR-001` | [app/api/task/stats/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/stats/route.ts#L6) | Unsupported invocation path |
| 181 | `NEXT-ISR-001` | [app/api/task/tags/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/tags/route.ts#L6) | Unsupported invocation path |
| 182 | `NEXT-ISR-001` | [app/api/task/tags/route.ts:32](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/tags/route.ts#L32) | Unsupported invocation path |
| 183 | `NEXT-ISR-001` | [app/api/task/tags/route.ts:63](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/tags/route.ts#L63) | Unsupported invocation path |
| 184 | `NEXT-ISR-001` | [app/api/task/timelogs/route.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/task/timelogs/route.ts#L7) | Unsupported invocation path |
| 185 | `NEXT-ISR-001` | [app/api/teams/\[id\]/route.ts:9](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/teams/%5Bid%5D/route.ts#L9) | Unsupported invocation path |
| 186 | `NEXT-ISR-001` | [app/api/teams/\[id\]/route.ts:84](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/teams/%5Bid%5D/route.ts#L84) | Unsupported invocation path |
| 187 | `NEXT-ISR-001` | [app/api/teams/\[id\]/route.ts:141](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/teams/%5Bid%5D/route.ts#L141) | Unsupported invocation path |
| 188 | `NEXT-ISR-001` | [app/api/teams/route.ts:11](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/teams/route.ts#L11) | Unsupported invocation path |
| 189 | `NEXT-ISR-001` | [app/api/teams/route.ts:101](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/teams/route.ts#L101) | Unsupported invocation path |
| 190 | `NEXT-ISR-001` | [app/api/users/\[id\]/route.ts:9](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/users/%5Bid%5D/route.ts#L9) | Unsupported invocation path |
| 191 | `NEXT-ISR-001` | [app/api/users/\[id\]/route.ts:121](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/users/%5Bid%5D/route.ts#L121) | Unsupported invocation path |
| 192 | `NEXT-ISR-001` | [app/api/users/route.ts:9](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/users/route.ts#L9) | Unsupported invocation path |
| 193 | `NEXT-ISR-001` | [app/api/users/route.ts:44](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/users/route.ts#L44) | Unsupported invocation path |
| 194 | `NEXT-ISR-001` | [app/api/utils/sign-url/route.ts:4](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/utils/sign-url/route.ts#L4) | Unresolved invocation target |
| 195 | `NEXT-ISR-001` | [app/api/workspace/route.ts:6](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/workspace/route.ts#L6) | Unsupported invocation path |
| 196 | `NEXT-ISR-001` | [app/api/workspace/route.ts:27](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/workspace/route.ts#L27) | Unsupported invocation path |
| 197 | `NEXT-LINK-001` | [components/CollapseMenuButton.tsx:154](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/CollapseMenuButton.tsx#L154) | Cannot verify next/link#default href, as |
| 198 | `NEXT-LINK-001` | [components/CollapseMenuButton.tsx:228](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/CollapseMenuButton.tsx#L228) | Cannot verify next/link#default href, as |
| 199 | `NEXT-LINK-001` | [components/Menu.tsx:77](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/Menu.tsx#L77) | Cannot verify next/link#default href, as |
| 200 | `NEXT-LINK-001` | [components/dashboard/DashboardMain.tsx:534](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/dashboard/DashboardMain.tsx#L534) | Cannot verify next/link#default href, as |
| 201 | `NEXTAUTH-002` | [app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 202 | `NEXTAUTH-003` | [proxy.ts:14](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/proxy.ts#L14) | Cannot verify next-auth/jwt#getToken req |
| 203 | `RHF-001` | [components/ui/form.tsx:40](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 204 | `RHF-010` | [components/ui/form.tsx:40](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 205 | `SUPABASE-002` | [lib/supabase/server.ts:4](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/lib/supabase/server.ts#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 206 | `SUPABASE-003` | [lib/supabase/server.ts:4](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/lib/supabase/server.ts#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 207 | `TQ-QUERY-002` | [lib/ReactQueryClientProvider.tsx:12](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/lib/ReactQueryClientProvider.tsx#L12) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 208 | `TQ-QUERY-012` | [hooks/useSignedImage.ts:7](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/hooks/useSignedImage.ts#L7) | Cannot verify @tanstack/react-query#useQuery enabled |
| 209 | `TQ-QUERY-012` | [hooks/useUser.ts:27](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/hooks/useUser.ts#L27) | Cannot verify @tanstack/react-query#useQuery enabled |
| 210 | `ZUSTAND-004` | [hooks/use-sidebar.ts:17](https://github.com/TVRCloud/unitide/blob/aa5ae360098cdab4260100357659663592a4bb54/hooks/use-sidebar.ts#L17) | Unresolved argument of zustand#create |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.5 | 0 | 280 | 116 | 1,210 |
| `@tanstack/react-query` | 5.100.9 | 0 | 249 | 3 | 0 |
| `zod` | 4.4.3 | 0 | 158 | 0 | 0 |
| `react-hook-form` | 7.75.0 | 0 | 90 | 2 | 0 |
| `date-fns` | 4.1.0 | 0 | 2 | 82 | 0 |
| `react` | 19.2.6 | 0 | 81 | 0 | 0 |
| `axios` | 1.16.0 | 0 | 48 | 0 | 1 |
| `mongoose` | 9.6.1 | 0 | 18 | 2 | 0 |
| `zustand` | 5.0.13 | 0 | 5 | 1 | 0 |
| `next-auth` | 4.24.14 | 0 | 2 | 2 | 0 |
| `@supabase/supabase-js` | 2.105.3 | 0 | 1 | 2 | 0 |
| `jose` | 6.2.3 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.6 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **934** | **210** | **1,211** |

<details>
<summary>Results by rule (76 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 46 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 16 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 62 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 0 | 1 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 2 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 18 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 0 | 488 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 67 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 489 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 12 | 0 | 56 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 28 | 0 | 6 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 26 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 55 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 55 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 9 | 4 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 34 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 99 | 0 | 6 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 55 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 69 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 33 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 28 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 11 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 39 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 18 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 18 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 18 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 18 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 18 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 48 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 9 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 22 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 48 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 29 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 10 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 14 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 103 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `jose`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 44 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@types/js-cookie`, `@types/luxon`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@vercel/speed-insights`, `bcryptjs`, `class-variance-authority`, `clsx`, `cmdk`, `eslint`, `eslint-config-next`, `framer-motion`, `immer`, `lucide-react`, `luxon`, `next-themes`, `postcss`, `react-day-picker`, `react-intersection-observer`, `recharts`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TVRCloud/unitide.git
cd unitide
git checkout aa5ae360098cdab4260100357659663592a4bb54
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
