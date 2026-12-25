# ISnackable/saf-duty

The scan reported no problems. 249 of the 1,693 checks stayed open.

| | |
|---|---|
| Project | [ISnackable/saf-duty](https://github.com/ISnackable/saf-duty) |
| Commit | [`52ec234`](https://github.com/ISnackable/saf-duty/tree/52ec2344450a728e91d3b427671c199529519717) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 169 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,693 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 340 | The code follows the rule |
| Open | 249 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,104 | The rule does not concern this place or the installed version |
| **Total** | **1,693** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ISnackable__saf-duty.csv](ISnackable__saf-duty.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 168 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 26 | Another function builds it. |
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 18 | It is added in a way that the source does not show completely. |
| A configuration value cannot be read | 6 | For example, a function builds the configuration. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| **Total** | **249** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.mjs:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/next.config.mjs#L1))

<details>
<summary>All 249 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [app/(dashboard)/admin/schedule-duty/loading.tsx:37](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/schedule-duty/loading.tsx#L37) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [components/dashboard-overview.tsx:160](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/dashboard-overview.tsx#L160) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [components/dashboard-overview.tsx:164](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/dashboard-overview.tsx#L164) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [components/date-picker.tsx:72](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/date-picker.tsx#L72) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [components/date-picker.tsx:76](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/date-picker.tsx#L76) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [components/date-picker.tsx:83](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/date-picker.tsx#L83) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-008` | [components/date-picker.tsx:83](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/date-picker.tsx#L83) | A condition decides whether date-fns#format runs |
| 8 | `DATEFNS-008` | [components/date-picker.tsx:89](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/date-picker.tsx#L89) | A condition decides whether date-fns#format runs |
| 9 | `DATEFNS-008` | [components/duty-roster.tsx:209](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/duty-roster.tsx#L209) | A condition decides whether date-fns#format runs |
| 10 | `DATEFNS-008` | [components/duty-roster.tsx:347](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/duty-roster.tsx#L347) | A condition decides whether date-fns#format runs |
| 11 | `DATEFNS-008` | [components/duty-roster.tsx:394](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/duty-roster.tsx#L394) | A condition decides whether date-fns#format runs |
| 12 | `DATEFNS-008` | [components/month-picker.tsx:60](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/month-picker.tsx#L60) | Unresolved argument of date-fns#format |
| 13 | `DATEFNS-008` | [components/month-picker.tsx:146](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/month-picker.tsx#L146) | Unresolved argument of date-fns#format |
| 14 | `DATEFNS-008` | [components/month-picker.tsx:176](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/month-picker.tsx#L176) | A condition decides whether date-fns#format runs |
| 15 | `DATEFNS-008` | [components/month-picker.tsx:198](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/month-picker.tsx#L198) | A condition decides whether date-fns#format runs |
| 16 | `DATEFNS-008` | [components/swap-duty.tsx:181](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/swap-duty.tsx#L181) | Unresolved argument of date-fns#format |
| 17 | `DATEFNS-008` | [components/swap-duty.tsx:216](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/swap-duty.tsx#L216) | Unresolved argument of date-fns#format |
| 18 | `DATEFNS-008` | [components/swap-duty.tsx:267](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/swap-duty.tsx#L267) | Unresolved argument of date-fns#format |
| 19 | `DATEFNS-008` | [components/swap-duty.tsx:302](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/swap-duty.tsx#L302) | Unresolved argument of date-fns#format |
| 20 | `DATEFNS-008` | [components/swap-duty.tsx:398](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/swap-duty.tsx#L398) | A condition decides whether date-fns#format runs |
| 21 | `DATEFNS-008` | [components/swap-duty.tsx:441](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/swap-duty.tsx#L441) | A condition decides whether date-fns#format runs |
| 22 | `DATEFNS-010` | [app/(dashboard)/api/profiles/\[id\]/swap-requests/route.ts:225](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/swap-requests/route.ts#L225) | A condition decides whether date-fns#addDays runs |
| 23 | `DATEFNS-010` | [components/date-picker.tsx:145](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/date-picker.tsx#L145) | Unresolved argument of date-fns#addDays |
| 24 | `DATEFNS-010` | [components/date-picker.tsx:147](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/date-picker.tsx#L147) | Unresolved argument of date-fns#addDays |
| 25 | `DATEFNS-010` | [components/date-picker.tsx:204](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/date-picker.tsx#L204) | Unresolved argument of date-fns#addDays |
| 26 | `DATEFNS-010` | [components/date-picker.tsx:206](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/date-picker.tsx#L206) | Unresolved argument of date-fns#addDays |
| 27 | `DATEFNS-010` | [lib/duty-roster.ts:48](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/duty-roster.ts#L48) | Unresolved argument of date-fns#addDays |
| 28 | `DATEFNS-011` | [components/duty-roster.tsx:179](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/duty-roster.tsx#L179) | A condition decides whether date-fns#parse runs |
| 29 | `DATEFNS-012` | [components/manage-blockout.tsx:33](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/manage-blockout.tsx#L33) | Cannot verify date-fns#eachDayOfInterval start, end |
| 30 | `DATEFNS-015` | [components/notifications-popover.tsx:177](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/notifications-popover.tsx#L177) | Unresolved argument of date-fns#formatDistanceToNow |
| 31 | `DATEFNS-016` | [utils/helper.ts:37](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/utils/helper.ts#L37) | A condition decides whether date-fns#isMatch runs |
| 32 | `DATEFNS-016` | [utils/helper.ts:51](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/utils/helper.ts#L51) | A condition decides whether date-fns#isMatch runs |
| 33 | `DATEFNS-016` | [utils/helper.ts:53](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/utils/helper.ts#L53) | A condition decides whether date-fns#isMatch runs |
| 34 | `DATEFNS-016` | [utils/helper.ts:56](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/utils/helper.ts#L56) | A condition decides whether date-fns#isMatch runs |
| 35 | `NEXT-ACTION-001` | [app/(auth)/actions.ts:21](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/actions.ts#L21) | - |
| 36 | `NEXT-ACTION-001` | [app/(auth)/actions.ts:57](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/actions.ts#L57) | - |
| 37 | `NEXT-ACTION-001` | [app/(auth)/actions.ts:97](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/actions.ts#L97) | - |
| 38 | `NEXT-ACTION-001` | [app/(auth)/actions.ts:103](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/actions.ts#L103) | - |
| 39 | `NEXT-ACTION-001` | [app/(auth)/actions.ts:136](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/actions.ts#L136) | Unresolved use server contract |
| 40 | `NEXT-ACTION-001` | [app/(auth)/actions.ts:152](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/actions.ts#L152) | Unresolved use server contract |
| 41 | `NEXT-ACTION-001` | [app/(auth)/actions.ts:196](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/actions.ts#L196) | Unresolved use server contract |
| 42 | `NEXT-ACTION-001` | [app/(dashboard)/actions.ts:9](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/actions.ts#L9) | Unresolved use server contract |
| 43 | `NEXT-ACTION-001` | [app/(dashboard)/actions.ts:29](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/actions.ts#L29) | Unresolved use server contract |
| 44 | `NEXT-ACTION-001` | [app/(dashboard)/actions.ts:46](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/actions.ts#L46) | Unresolved use server contract |
| 45 | `NEXT-ACTION-001` | [app/(dashboard)/actions.ts:63](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/actions.ts#L63) | Unresolved use server contract |
| 46 | `NEXT-ACTION-001` | [lib/supabase/data.ts:29](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/supabase/data.ts#L29) | - |
| 47 | `NEXT-ACTION-001` | [lib/supabase/data.ts:66](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/supabase/data.ts#L66) | - |
| 48 | `NEXT-ACTION-001` | [lib/supabase/data.ts:83](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/supabase/data.ts#L83) | - |
| 49 | `NEXT-ACTION-001` | [lib/supabase/data.ts:100](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/supabase/data.ts#L100) | - |
| 50 | `NEXT-ACTION-001` | [lib/supabase/data.ts:117](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/supabase/data.ts#L117) | - |
| 51 | `NEXT-ACTION-001` | [lib/supabase/data.ts:134](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/supabase/data.ts#L134) | - |
| 52 | `NEXT-APP-001` | [app/(auth)/auth/callback/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/auth/callback/route.ts#L1) | - |
| 53 | `NEXT-APP-001` | [app/(auth)/auth/confirm/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/auth/confirm/route.ts#L1) | - |
| 54 | `NEXT-APP-001` | [app/(auth)/change-password/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/change-password/page.tsx#L1) | - |
| 55 | `NEXT-APP-001` | [app/(auth)/login/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/login/page.tsx#L1) | - |
| 56 | `NEXT-APP-001` | [app/(auth)/register/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/register/page.tsx#L1) | - |
| 57 | `NEXT-APP-001` | [app/(auth)/reset-password/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/reset-password/page.tsx#L1) | - |
| 58 | `NEXT-APP-001` | [app/(dashboard)/admin/manage-personnel/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/manage-personnel/page.tsx#L1) | - |
| 59 | `NEXT-APP-001` | [app/(dashboard)/admin/schedule-duty/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/schedule-duty/page.tsx#L1) | - |
| 60 | `NEXT-APP-001` | [app/(dashboard)/api/profiles/\[id\]/blockout-dates/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/blockout-dates/route.ts#L1) | - |
| 61 | `NEXT-APP-001` | [app/(dashboard)/api/profiles/\[id\]/max-blockouts/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/max-blockouts/route.ts#L1) | - |
| 62 | `NEXT-APP-001` | [app/(dashboard)/api/profiles/\[id\]/notifications/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/notifications/route.ts#L1) | - |
| 63 | `NEXT-APP-001` | [app/(dashboard)/api/profiles/\[id\]/role/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/role/route.ts#L1) | - |
| 64 | `NEXT-APP-001` | [app/(dashboard)/api/profiles/\[id\]/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/route.ts#L1) | - |
| 65 | `NEXT-APP-001` | [app/(dashboard)/api/profiles/\[id\]/swap-requests/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/swap-requests/route.ts#L1) | - |
| 66 | `NEXT-APP-001` | [app/(dashboard)/api/profiles/\[id\]/upcoming-duties/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/upcoming-duties/route.ts#L1) | - |
| 67 | `NEXT-APP-001` | [app/(dashboard)/api/profiles/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/route.ts#L1) | - |
| 68 | `NEXT-APP-001` | [app/(dashboard)/api/rosters/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/rosters/route.ts#L1) | - |
| 69 | `NEXT-APP-001` | [app/(dashboard)/collections/ippt/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/ippt/page.tsx#L1) | - |
| 70 | `NEXT-APP-001` | [app/(dashboard)/collections/ord/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/ord/page.tsx#L1) | - |
| 71 | `NEXT-APP-001` | [app/(dashboard)/collections/pay-day/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/pay-day/page.tsx#L1) | - |
| 72 | `NEXT-APP-001` | [app/(dashboard)/duty-personnels/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/duty-personnels/page.tsx#L1) | - |
| 73 | `NEXT-APP-001` | [app/(dashboard)/duty-roster/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/duty-roster/page.tsx#L1) | - |
| 74 | `NEXT-APP-001` | [app/(dashboard)/manage-blockouts/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/manage-blockouts/page.tsx#L1) | - |
| 75 | `NEXT-APP-001` | [app/(dashboard)/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/page.tsx#L1) | - |
| 76 | `NEXT-APP-001` | [app/(dashboard)/settings/account/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/account/page.tsx#L1) | - |
| 77 | `NEXT-APP-001` | [app/(dashboard)/settings/appearance/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/appearance/page.tsx#L1) | - |
| 78 | `NEXT-APP-001` | [app/(dashboard)/settings/notifications/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/notifications/page.tsx#L1) | - |
| 79 | `NEXT-APP-001` | [app/(dashboard)/settings/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/page.tsx#L1) | - |
| 80 | `NEXT-APP-001` | [app/(dashboard)/swap-duties/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/swap-duties/page.tsx#L1) | - |
| 81 | `NEXT-APP-001` | [app/(external)/faq/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/faq/page.tsx#L1) | - |
| 82 | `NEXT-APP-001` | [app/(external)/privacy/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/privacy/page.tsx#L1) | - |
| 83 | `NEXT-APP-001` | [app/(external)/terms/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/terms/page.tsx#L1) | - |
| 84 | `NEXT-CONFIG-001` | [next.config.mjs:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 85 | `NEXT-CONFIG-002` | [next.config.mjs:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/next.config.mjs#L1) | Unresolved configuration field distDir |
| 86 | `NEXT-CONFIG-003` | [next.config.mjs:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/next.config.mjs#L1) | Unresolved configuration field basePath |
| 87 | `NEXT-FETCH-001` | [app/(auth)/change-password/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/change-password/page.tsx#L1) | - |
| 88 | `NEXT-FETCH-001` | [app/(auth)/login/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/login/page.tsx#L1) | - |
| 89 | `NEXT-FETCH-001` | [app/(auth)/register/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/register/page.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-FETCH-001` | [app/(auth)/reset-password/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/reset-password/page.tsx#L1) | - |
| 91 | `NEXT-FETCH-001` | [app/(dashboard)/admin/manage-personnel/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/manage-personnel/page.tsx#L1) | - |
| 92 | `NEXT-FETCH-001` | [app/(dashboard)/admin/schedule-duty/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/schedule-duty/page.tsx#L1) | Unresolved nested view calls |
| 93 | `NEXT-FETCH-001` | [app/(dashboard)/collections/ippt/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/ippt/page.tsx#L1) | - |
| 94 | `NEXT-FETCH-001` | [app/(dashboard)/collections/ord/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/ord/page.tsx#L1) | - |
| 95 | `NEXT-FETCH-001` | [app/(dashboard)/collections/pay-day/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/pay-day/page.tsx#L1) | - |
| 96 | `NEXT-FETCH-001` | [app/(dashboard)/duty-personnels/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/duty-personnels/page.tsx#L1) | - |
| 97 | `NEXT-FETCH-001` | [app/(dashboard)/duty-roster/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/duty-roster/page.tsx#L1) | - |
| 98 | `NEXT-FETCH-001` | [app/(dashboard)/layout.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/layout.tsx#L1) | - |
| 99 | `NEXT-FETCH-001` | [app/(dashboard)/manage-blockouts/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/manage-blockouts/page.tsx#L1) | - |
| 100 | `NEXT-FETCH-001` | [app/(dashboard)/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/page.tsx#L1) | - |
| 101 | `NEXT-FETCH-001` | [app/(dashboard)/settings/account/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/account/page.tsx#L1) | - |
| 102 | `NEXT-FETCH-001` | [app/(dashboard)/settings/appearance/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/appearance/page.tsx#L1) | - |
| 103 | `NEXT-FETCH-001` | [app/(dashboard)/settings/layout.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/layout.tsx#L1) | - |
| 104 | `NEXT-FETCH-001` | [app/(dashboard)/settings/notifications/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/notifications/page.tsx#L1) | - |
| 105 | `NEXT-FETCH-001` | [app/(dashboard)/settings/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/page.tsx#L1) | - |
| 106 | `NEXT-FETCH-001` | [app/(dashboard)/swap-duties/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/swap-duties/page.tsx#L1) | - |
| 107 | `NEXT-FETCH-001` | [app/(external)/faq/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/faq/page.tsx#L1) | - |
| 108 | `NEXT-FETCH-001` | [app/(external)/privacy/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/privacy/page.tsx#L1) | - |
| 109 | `NEXT-FETCH-001` | [app/(external)/terms/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/terms/page.tsx#L1) | - |
| 110 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/layout.tsx#L1) | Unresolved nested view calls |
| 111 | `NEXT-GROUP-001` | [app/(auth)/change-password/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/change-password/page.tsx#L1) | - |
| 112 | `NEXT-GROUP-001` | [app/(auth)/login/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/login/page.tsx#L1) | - |
| 113 | `NEXT-GROUP-001` | [app/(auth)/register/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/register/page.tsx#L1) | - |
| 114 | `NEXT-GROUP-001` | [app/(auth)/reset-password/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/reset-password/page.tsx#L1) | - |
| 115 | `NEXT-GROUP-001` | [app/(dashboard)/admin/manage-personnel/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/manage-personnel/page.tsx#L1) | - |
| 116 | `NEXT-GROUP-001` | [app/(dashboard)/admin/schedule-duty/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/schedule-duty/page.tsx#L1) | - |
| 117 | `NEXT-GROUP-001` | [app/(dashboard)/collections/ippt/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/ippt/page.tsx#L1) | - |
| 118 | `NEXT-GROUP-001` | [app/(dashboard)/collections/ord/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/ord/page.tsx#L1) | - |
| 119 | `NEXT-GROUP-001` | [app/(dashboard)/collections/pay-day/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/pay-day/page.tsx#L1) | - |
| 120 | `NEXT-GROUP-001` | [app/(dashboard)/duty-personnels/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/duty-personnels/page.tsx#L1) | - |
| 121 | `NEXT-GROUP-001` | [app/(dashboard)/duty-roster/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/duty-roster/page.tsx#L1) | - |
| 122 | `NEXT-GROUP-001` | [app/(dashboard)/manage-blockouts/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/manage-blockouts/page.tsx#L1) | - |
| 123 | `NEXT-GROUP-001` | [app/(dashboard)/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/page.tsx#L1) | - |
| 124 | `NEXT-GROUP-001` | [app/(dashboard)/settings/account/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/account/page.tsx#L1) | - |
| 125 | `NEXT-GROUP-001` | [app/(dashboard)/settings/appearance/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/appearance/page.tsx#L1) | - |
| 126 | `NEXT-GROUP-001` | [app/(dashboard)/settings/notifications/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/notifications/page.tsx#L1) | - |
| 127 | `NEXT-GROUP-001` | [app/(dashboard)/settings/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/page.tsx#L1) | - |
| 128 | `NEXT-GROUP-001` | [app/(dashboard)/swap-duties/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/swap-duties/page.tsx#L1) | - |
| 129 | `NEXT-GROUP-001` | [app/(external)/faq/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/faq/page.tsx#L1) | - |
| 130 | `NEXT-GROUP-001` | [app/(external)/privacy/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/privacy/page.tsx#L1) | - |
| 131 | `NEXT-GROUP-001` | [app/(external)/terms/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/terms/page.tsx#L1) | - |
| 132 | `NEXT-HANDLER-001` | [app/(auth)/auth/callback/route.ts:5](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/auth/callback/route.ts#L5) | Unresolved result flow for GET |
| 133 | `NEXT-HANDLER-001` | [app/(auth)/auth/confirm/route.ts:6](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/auth/confirm/route.ts#L6) | Unresolved result flow for GET |
| 134 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/blockout-dates/route.ts:15](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/blockout-dates/route.ts#L15) | Unresolved entry POST |
| 135 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/max-blockouts/route.ts:10](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/max-blockouts/route.ts#L10) | Unresolved entry PATCH |
| 136 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/notifications/route.ts:6](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/notifications/route.ts#L6) | Unresolved entry GET |
| 137 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/notifications/route.ts:42](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/notifications/route.ts#L42) | Unresolved entry DELETE |
| 138 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/notifications/route.ts:86](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/notifications/route.ts#L86) | Unresolved entry PATCH |
| 139 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/role/route.ts:10](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/role/route.ts#L10) | Unresolved entry PATCH |
| 140 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/route.ts:50](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/route.ts#L50) | Unresolved entry GET |
| 141 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/route.ts:86](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/route.ts#L86) | Unresolved entry PATCH |
| 142 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/route.ts:147](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/route.ts#L147) | Unresolved entry DELETE |
| 143 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/swap-requests/route.ts:47](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/swap-requests/route.ts#L47) | Unresolved entry GET |
| 144 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/swap-requests/route.ts:83](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/swap-requests/route.ts#L83) | Unresolved entry POST |
| 145 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/swap-requests/route.ts:164](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/swap-requests/route.ts#L164) | Unresolved entry DELETE |
| 146 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/swap-requests/route.ts:228](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/swap-requests/route.ts#L228) | Unresolved entry PATCH |
| 147 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/\[id\]/upcoming-duties/route.ts:6](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/upcoming-duties/route.ts#L6) | Unresolved entry GET |
| 148 | `NEXT-HANDLER-001` | [app/(dashboard)/api/profiles/route.ts:6](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/route.ts#L6) | Unresolved entry GET |
| 149 | `NEXT-HANDLER-001` | [app/(dashboard)/api/rosters/route.ts:34](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/rosters/route.ts#L34) | Unresolved entry GET |
| 150 | `NEXT-HANDLER-001` | [app/(dashboard)/api/rosters/route.ts:63](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/rosters/route.ts#L63) | Unresolved entry POST |
| 151 | `NEXT-IMAGE-001` | [app/(external)/faq/page.tsx:25](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/faq/page.tsx#L25) | Cannot verify next/image#default width, height |
| 152 | `NEXT-IMAGE-001` | [components/dashboard-overview.tsx:204](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/dashboard-overview.tsx#L204) | Cannot verify next/image#default width, height |
| 153 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/layout.tsx#L1) | - |
| 154 | `NEXT-LINK-001` | [components/progress-bar.tsx:75](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/progress-bar.tsx#L75) | Cannot verify next/link#default href, as |
| 155 | `NEXT-LINK-001` | [components/settings-nav.tsx:28](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/settings-nav.tsx#L28) | Cannot verify next/link#default href, as |
| 156 | `NEXT-LOADING-001` | [app/(dashboard)/admin/schedule-duty/loading.tsx:15](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/schedule-duty/loading.tsx#L15) | - |
| 157 | `NEXT-LOCALE-001` | [next.config.mjs:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/next.config.mjs#L1) | Unresolved configuration combination |
| 158 | `NEXT-META-001` | [app/(auth)/change-password/page.tsx:7](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/change-password/page.tsx#L7) | - |
| 159 | `NEXT-META-001` | [app/(auth)/login/page.tsx:15](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/login/page.tsx#L15) | - |
| 160 | `NEXT-META-001` | [app/(auth)/register/page.tsx:10](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/register/page.tsx#L10) | - |
| 161 | `NEXT-META-001` | [app/(auth)/reset-password/page.tsx:8](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/reset-password/page.tsx#L8) | - |
| 162 | `NEXT-META-001` | [app/(dashboard)/admin/manage-personnel/page.tsx:7](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/manage-personnel/page.tsx#L7) | - |
| 163 | `NEXT-META-001` | [app/(dashboard)/admin/schedule-duty/page.tsx:12](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/schedule-duty/page.tsx#L12) | - |
| 164 | `NEXT-META-001` | [app/(dashboard)/collections/ippt/page.tsx:6](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/ippt/page.tsx#L6) | - |
| 165 | `NEXT-META-001` | [app/(dashboard)/collections/ord/page.tsx:6](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/ord/page.tsx#L6) | - |
| 166 | `NEXT-META-001` | [app/(dashboard)/collections/pay-day/page.tsx:29](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/pay-day/page.tsx#L29) | - |
| 167 | `NEXT-META-001` | [app/(dashboard)/duty-personnels/page.tsx:8](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/duty-personnels/page.tsx#L8) | - |
| 168 | `NEXT-META-001` | [app/(dashboard)/duty-roster/page.tsx:6](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/duty-roster/page.tsx#L6) | - |
| 169 | `NEXT-META-001` | [app/(dashboard)/layout.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/layout.tsx#L1) | - |
| 170 | `NEXT-META-001` | [app/(dashboard)/manage-blockouts/page.tsx:10](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/manage-blockouts/page.tsx#L10) | - |
| 171 | `NEXT-META-001` | [app/(dashboard)/page.tsx:5](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/page.tsx#L5) | - |
| 172 | `NEXT-META-001` | [app/(dashboard)/settings/account/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/account/page.tsx#L1) | - |
| 173 | `NEXT-META-001` | [app/(dashboard)/settings/appearance/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/appearance/page.tsx#L1) | - |
| 174 | `NEXT-META-001` | [app/(dashboard)/settings/layout.tsx:6](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/layout.tsx#L6) | - |
| 175 | `NEXT-META-001` | [app/(dashboard)/settings/notifications/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/notifications/page.tsx#L1) | - |
| 176 | `NEXT-META-001` | [app/(dashboard)/settings/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/page.tsx#L1) | - |
| 177 | `NEXT-META-001` | [app/(dashboard)/swap-duties/page.tsx:6](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/swap-duties/page.tsx#L6) | - |
| 178 | `NEXT-META-001` | [app/(external)/faq/page.tsx:14](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/faq/page.tsx#L14) | - |
| 179 | `NEXT-META-001` | [app/(external)/privacy/page.tsx:8](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/privacy/page.tsx#L8) | - |
| 180 | `NEXT-META-001` | [app/(external)/terms/page.tsx:8](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/terms/page.tsx#L8) | - |
| 181 | `NEXT-META-001` | [app/layout.tsx:16](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/layout.tsx#L16) | - |
| 182 | `NEXT-RSC-001` | [app/(auth)/auth/callback/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/auth/callback/route.ts#L1) | - |
| 183 | `NEXT-RSC-001` | [app/(auth)/auth/confirm/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/auth/confirm/route.ts#L1) | - |
| 184 | `NEXT-RSC-001` | [app/(auth)/change-password/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/change-password/page.tsx#L1) | - |
| 185 | `NEXT-RSC-001` | [app/(auth)/login/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/login/page.tsx#L1) | - |
| 186 | `NEXT-RSC-001` | [app/(auth)/register/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/register/page.tsx#L1) | Unresolved nested view calls |
| 187 | `NEXT-RSC-001` | [app/(auth)/reset-password/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28auth%29/reset-password/page.tsx#L1) | - |
| 188 | `NEXT-RSC-001` | [app/(dashboard)/admin/manage-personnel/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/manage-personnel/page.tsx#L1) | - |
| 189 | `NEXT-RSC-001` | [app/(dashboard)/admin/schedule-duty/loading.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/schedule-duty/loading.tsx#L1) | - |
| 190 | `NEXT-RSC-001` | [app/(dashboard)/admin/schedule-duty/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/admin/schedule-duty/page.tsx#L1) | Unresolved nested view calls |
| 191 | `NEXT-RSC-001` | [app/(dashboard)/api/profiles/\[id\]/blockout-dates/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/blockout-dates/route.ts#L1) | - |
| 192 | `NEXT-RSC-001` | [app/(dashboard)/api/profiles/\[id\]/max-blockouts/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/max-blockouts/route.ts#L1) | - |
| 193 | `NEXT-RSC-001` | [app/(dashboard)/api/profiles/\[id\]/notifications/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/notifications/route.ts#L1) | - |
| 194 | `NEXT-RSC-001` | [app/(dashboard)/api/profiles/\[id\]/role/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/role/route.ts#L1) | - |
| 195 | `NEXT-RSC-001` | [app/(dashboard)/api/profiles/\[id\]/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/route.ts#L1) | - |
| 196 | `NEXT-RSC-001` | [app/(dashboard)/api/profiles/\[id\]/swap-requests/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/swap-requests/route.ts#L1) | - |
| 197 | `NEXT-RSC-001` | [app/(dashboard)/api/profiles/\[id\]/upcoming-duties/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/upcoming-duties/route.ts#L1) | - |
| 198 | `NEXT-RSC-001` | [app/(dashboard)/api/profiles/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/route.ts#L1) | - |
| 199 | `NEXT-RSC-001` | [app/(dashboard)/api/rosters/route.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/rosters/route.ts#L1) | - |
| 200 | `NEXT-RSC-001` | [app/(dashboard)/collections/ippt/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/ippt/page.tsx#L1) | - |
| 201 | `NEXT-RSC-001` | [app/(dashboard)/collections/ord/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/ord/page.tsx#L1) | - |
| 202 | `NEXT-RSC-001` | [app/(dashboard)/collections/pay-day/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/collections/pay-day/page.tsx#L1) | - |
| 203 | `NEXT-RSC-001` | [app/(dashboard)/duty-personnels/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/duty-personnels/page.tsx#L1) | - |
| 204 | `NEXT-RSC-001` | [app/(dashboard)/duty-roster/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/duty-roster/page.tsx#L1) | - |
| 205 | `NEXT-RSC-001` | [app/(dashboard)/layout.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/layout.tsx#L1) | - |
| 206 | `NEXT-RSC-001` | [app/(dashboard)/manage-blockouts/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/manage-blockouts/page.tsx#L1) | - |
| 207 | `NEXT-RSC-001` | [app/(dashboard)/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/page.tsx#L1) | - |
| 208 | `NEXT-RSC-001` | [app/(dashboard)/settings/account/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/account/page.tsx#L1) | - |
| 209 | `NEXT-RSC-001` | [app/(dashboard)/settings/appearance/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/appearance/page.tsx#L1) | - |
| 210 | `NEXT-RSC-001` | [app/(dashboard)/settings/layout.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/layout.tsx#L1) | - |
| 211 | `NEXT-RSC-001` | [app/(dashboard)/settings/notifications/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/notifications/page.tsx#L1) | - |
| 212 | `NEXT-RSC-001` | [app/(dashboard)/settings/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/settings/page.tsx#L1) | - |
| 213 | `NEXT-RSC-001` | [app/(dashboard)/swap-duties/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/swap-duties/page.tsx#L1) | - |
| 214 | `NEXT-RSC-001` | [app/(external)/faq/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/faq/page.tsx#L1) | - |
| 215 | `NEXT-RSC-001` | [app/(external)/privacy/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/privacy/page.tsx#L1) | - |
| 216 | `NEXT-RSC-001` | [app/(external)/terms/page.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28external%29/terms/page.tsx#L1) | - |
| 217 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/layout.tsx#L1) | Unresolved nested view calls |
| 218 | `NEXT-RSC-001` | [app/manifest.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/manifest.ts#L1) | - |
| 219 | `NEXT-RSC-001` | [app/not-found.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/not-found.tsx#L1) | - |
| 220 | `NEXT-RSC-001` | [app/robots.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/robots.ts#L1) | - |
| 221 | `NEXT-RSC-001` | [components/highlight.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/highlight.tsx#L1) | - |
| 222 | `NEXT-RSC-001` | [components/icons.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/icons.tsx#L1) | - |
| 223 | `NEXT-RSC-001` | [components/loading-button.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/loading-button.tsx#L1) | - |
| 224 | `NEXT-RSC-001` | [components/ui/badge.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/ui/badge.tsx#L1) | - |
| 225 | `NEXT-RSC-001` | [components/ui/button.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/ui/button.tsx#L1) | - |
| 226 | `NEXT-RSC-001` | [components/ui/card.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/ui/card.tsx#L1) | - |
| 227 | `NEXT-RSC-001` | [components/ui/input.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/ui/input.tsx#L1) | - |
| 228 | `NEXT-RSC-001` | [components/ui/table.tsx:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/ui/table.tsx#L1) | - |
| 229 | `NEXT-RSC-001` | [lib/auth-handler.ts:3](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/auth-handler.ts#L3) | - |
| 230 | `NEXT-RSC-001` | [lib/config.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/config.ts#L1) | - |
| 231 | `NEXT-RSC-001` | [lib/demo-data.ts:2](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/demo-data.ts#L2) | - |
| 232 | `NEXT-RSC-001` | [lib/get-config-value.ts:2](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/get-config-value.ts#L2) | - |
| 233 | `NEXT-RSC-001` | [lib/rate-limit.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/rate-limit.ts#L1) | - |
| 234 | `NEXT-RSC-001` | [lib/site-config.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/site-config.ts#L1) | - |
| 235 | `NEXT-RSC-001` | [lib/supabase/clients/middleware.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/supabase/clients/middleware.ts#L1) | - |
| 236 | `NEXT-RSC-001` | [lib/supabase/clients/server.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/supabase/clients/server.ts#L1) | - |
| 237 | `NEXT-RSC-001` | [lib/supabase/data.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/supabase/data.ts#L1) | - |
| 238 | `NEXT-RSC-001` | [lib/supabase/queries.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/supabase/queries.ts#L1) | - |
| 239 | `NEXT-RSC-001` | [lib/utils.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/lib/utils.ts#L1) | - |
| 240 | `NEXT-RSC-001` | [middleware.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/middleware.ts#L1) | - |
| 241 | `NEXT-RSC-001` | [site.config.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/site.config.ts#L1) | - |
| 242 | `NEXT-RSC-001` | [utils/helper.ts:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/utils/helper.ts#L1) | - |
| 243 | `NEXT-TARGET-001` | [next.config.mjs:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/next.config.mjs#L1) | Unresolved configuration field target |
| 244 | `NEXT-WORKSPACE-001` | [next.config.mjs:1](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 245 | `RHF-001` | [components/ui/form.tsx:39](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/ui/form.tsx#L39) | Cannot verify react-hook-form#Controller render |
| 246 | `RHF-010` | [components/ui/form.tsx:39](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/ui/form.tsx#L39) | Cannot verify react-hook-form#Controller name |
| 247 | `RHF-012` | [components/ui/form.tsx:48](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/components/ui/form.tsx#L48) | Cannot verify react-hook-form#useController name |
| 248 | `SUPABASE-002` | [app/(dashboard)/api/profiles/\[id\]/route.ts:162](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/route.ts#L162) | Unresolved argument of @supabase/supabase-js#createClient |
| 249 | `SUPABASE-003` | [app/(dashboard)/api/profiles/\[id\]/route.ts:162](https://github.com/ISnackable/saf-duty/blob/52ec2344450a728e91d3b427671c199529519717/app/%28dashboard%29/api/profiles/%5Bid%5D/route.ts#L162) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.0.5 | 0 | 26 | 210 | 975 |
| `react` | 19.0.0 | 0 | 232 | 0 | 0 |
| `zod` | 3.24.0 | 0 | 0 | 0 | 124 |
| `react-hook-form` | 7.54.0 | 0 | 61 | 3 | 0 |
| `date-fns` | 4.1.0 | 0 | 20 | 34 | 0 |
| `@tanstack/react-table` | 8.20.5 | 0 | 0 | 0 | 5 |
| `@supabase/supabase-js` | 2.47.3 | 0 | 1 | 2 | 0 |
| `react-dom` | 19.0.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **340** | **249** | **1,104** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 16 | 21 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 2 | 6 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 2 | 1 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 0 | 1 | 0 |
| [`DATEFNS-016`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/isMatch/index.ts#L304-L310) | 0 | 0 | 4 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 17 | 402 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 32 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 419 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 48 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 24 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 21 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 19 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 6 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 19 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 26 | 2 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 24 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 61 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 19 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 35 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 23 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 12 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 123 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 33 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 54 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-002`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 12 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 12 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 12 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 12 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 12 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`RHF-012`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/useController.ts#L53-L61) | 0 | 0 | 1 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 29 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 2 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 10 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 83 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.20.5 (rules cover 9.x), `tailwindcss` 3.4.16 (rules cover 4.x), `zod` 3.24.0 (rules cover 4.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 69 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chakra-ui/number-input`, `@hookform/resolvers`, `@next/bundle-analyzer`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@radix-ui/react-visually-hidden`, `@serwist/core`, `@serwist/next`, `@supabase/ssr`, `@tabler/icons-react`, `@trivago/prettier-plugin-sort-imports`, `@types/node`, `@types/react`, `@types/react-dom`, `add-to-calendar-button-react`, `autoprefixer`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `cmdk`, `compressorjs`, `driver.js`, `embla-carousel-react`, `encoding`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-unused-imports`, `geist`, `input-otp`, `motion`, `next-safe-action`, `next-themes`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `react-archer`, `react-day-picker`, `react-virtuoso`, `server-only`, `serwist`, `sonner`, `swr`, `tailwind-merge`, `tailwindcss-animate`, `type-fest`, `typescript`, `use-debounce`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ISnackable/saf-duty.git
cd saf-duty
git checkout 52ec2344450a728e91d3b427671c199529519717
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
