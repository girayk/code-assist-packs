# khangpt2k6/-CaresLink

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [khangpt2k6/-CaresLink](https://github.com/khangpt2k6/-CaresLink) |
| Commit | [`8a64b4e`](https://github.com/khangpt2k6/-CaresLink/tree/8a64b4efe8a8599bed0d24b55e011140fbcc7927) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 231 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,381 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 814 | The code follows the rule |
| Open | 272 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,294 | The rule does not concern this place or the installed version |
| **Total** | **2,381** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [khangpt2k6__-CaresLink.csv](khangpt2k6__-CaresLink.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `CLERK-NEXT-005`, 1 place

| | |
|---|---|
| Rule | `CLERK-NEXT-005` ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42)) |
| Severity | Warning |
| Library | `@clerk/nextjs` 7.0.4 |
| Review | Not reviewed |

**Problem.** createRouteMatcher() is deprecated since 7.5.14: it emits a deprecation warning and middleware-based path matching can diverge from how Next.js routes requests.

**Fix.** Move the auth check into each page, layout, Route Handler or Server Action that accesses protected data.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 106 | Another function builds it. |
| The call cannot be followed | 106 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 60 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **272** | |

<details>
<summary>All 272 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/app/(dashboard)/availability/page.tsx:783](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/availability/page.tsx#L783) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/app/(dashboard)/availability/page.tsx:960](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/availability/page.tsx#L960) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/app/(dashboard)/availability/page.tsx:1018](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/availability/page.tsx#L1018) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [src/app/(dashboard)/calendar/page.tsx:1433](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1433) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [src/app/(dashboard)/calendar/page.tsx:1472](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1472) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [src/app/(dashboard)/calendar/page.tsx:1492](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1492) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [src/app/(dashboard)/calendar/page.tsx:1622](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1622) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [src/app/(dashboard)/calendar/page.tsx:1663](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1663) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-008` | [src/app/(dashboard)/calendar/page.tsx:1854](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1854) | Unresolved argument of date-fns#format |
| 10 | `DATEFNS-008` | [src/app/(dashboard)/calendar/page.tsx:1888](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1888) | Unresolved argument of date-fns#format |
| 11 | `DATEFNS-008` | [src/app/(dashboard)/calendar/page.tsx:1931](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1931) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [src/app/(dashboard)/calendar/page.tsx:1951](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1951) | Unresolved argument of date-fns#format |
| 13 | `DATEFNS-008` | [src/app/(dashboard)/calendar/page.tsx:2163](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L2163) | Unresolved argument of date-fns#format |
| 14 | `DATEFNS-008` | [src/app/(dashboard)/interviews/page.tsx:267](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/interviews/page.tsx#L267) | Unresolved argument of date-fns#format |
| 15 | `DATEFNS-008` | [src/app/(dashboard)/interviews/page.tsx:268](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/interviews/page.tsx#L268) | Unresolved argument of date-fns#format |
| 16 | `DATEFNS-008` | [src/app/(public)/book/cancel/page.tsx:131](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/cancel/page.tsx#L131) | Unresolved argument of date-fns#format |
| 17 | `DATEFNS-008` | [src/app/(public)/book/cancel/page.tsx:135](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/cancel/page.tsx#L135) | Unresolved argument of date-fns#format |
| 18 | `DATEFNS-008` | [src/app/(public)/book/confirm/page.tsx:105](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/confirm/page.tsx#L105) | Unresolved argument of date-fns#format |
| 19 | `DATEFNS-008` | [src/app/(public)/book/confirm/page.tsx:109](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/confirm/page.tsx#L109) | Unresolved argument of date-fns#format |
| 20 | `DATEFNS-008` | [src/app/(public)/book/confirm/page.tsx:143](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/confirm/page.tsx#L143) | Unresolved argument of date-fns#format |
| 21 | `DATEFNS-008` | [src/app/(public)/book/confirm/page.tsx:147](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/confirm/page.tsx#L147) | Unresolved argument of date-fns#format |
| 22 | `DATEFNS-008` | [src/app/(public)/book/page.tsx:145](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/page.tsx#L145) | Unresolved argument of date-fns#format |
| 23 | `DATEFNS-008` | [src/app/(public)/book/page.tsx:257](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/page.tsx#L257) | Unresolved argument of date-fns#format |
| 24 | `DATEFNS-008` | [src/app/(public)/book/page.tsx:257](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/page.tsx#L257) | Unresolved argument of date-fns#format |
| 25 | `DATEFNS-008` | [src/app/(public)/book/page.tsx:259](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/page.tsx#L259) | Unresolved argument of date-fns#format |
| 26 | `DATEFNS-008` | [src/app/(public)/book/page.tsx:380](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28public%29/book/page.tsx#L380) | Unresolved argument of date-fns#format |
| 27 | `DATEFNS-008` | [src/components/booking/booking-form.tsx:106](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/booking-form.tsx#L106) | Unresolved argument of date-fns#format |
| 28 | `DATEFNS-008` | [src/components/booking/booking-form.tsx:110](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/booking-form.tsx#L110) | Unresolved argument of date-fns#format |
| 29 | `DATEFNS-008` | [src/components/booking/confirmation.tsx:97](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/confirmation.tsx#L97) | Unresolved argument of date-fns#format |
| 30 | `DATEFNS-008` | [src/components/booking/confirmation.tsx:101](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/confirmation.tsx#L101) | Unresolved argument of date-fns#format |
| 31 | `DATEFNS-008` | [src/components/booking/confirmation.tsx:101](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/confirmation.tsx#L101) | Unresolved argument of date-fns#format |
| 32 | `DATEFNS-008` | [src/components/booking/date-picker.tsx:75](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/date-picker.tsx#L75) | Unresolved argument of date-fns#format |
| 33 | `DATEFNS-008` | [src/components/booking/time-slots.tsx:46](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/time-slots.tsx#L46) | Unresolved argument of date-fns#format |
| 34 | `DATEFNS-008` | [src/components/interview-card.tsx:101](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/interview-card.tsx#L101) | Unresolved argument of date-fns#format |
| 35 | `DATEFNS-008` | [src/components/interview-card.tsx:105](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/interview-card.tsx#L105) | Unresolved argument of date-fns#format |
| 36 | `DATEFNS-010` | [src/app/(dashboard)/availability/page.tsx:236](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/availability/page.tsx#L236) | Unresolved argument of date-fns#addDays |
| 37 | `DATEFNS-010` | [src/app/(dashboard)/calendar/page.tsx:227](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L227) | Unresolved argument of date-fns#addDays |
| 38 | `DATEFNS-010` | [src/components/booking/date-picker.tsx:52](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/date-picker.tsx#L52) | Unresolved argument of date-fns#addDays |
| 39 | `DATEFNS-010` | [src/components/booking/date-picker.tsx:53](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/date-picker.tsx#L53) | Unresolved argument of date-fns#addDays |
| 40 | `DATEFNS-010` | [src/components/booking/date-picker.tsx:61](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/date-picker.tsx#L61) | Unresolved argument of date-fns#addDays |
| 41 | `DATEFNS-010` | [src/components/booking/date-picker.tsx:62](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/date-picker.tsx#L62) | Unresolved argument of date-fns#addDays |
| 42 | `DATEFNS-012` | [src/app/(dashboard)/availability/page.tsx:470](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/availability/page.tsx#L470) | Cannot verify date-fns#eachDayOfInterval start, end |
| 43 | `DATEFNS-012` | [src/app/(dashboard)/calendar/page.tsx:876](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L876) | Cannot verify date-fns#eachDayOfInterval start, end |
| 44 | `DATEFNS-012` | [src/components/booking/date-picker.tsx:47](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/date-picker.tsx#L47) | Cannot verify date-fns#eachDayOfInterval start, end |
| 45 | `DATEFNS-012` | [src/components/booking/date-picker.tsx:51](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/date-picker.tsx#L51) | Cannot verify date-fns#eachDayOfInterval start, end |
| 46 | `DATEFNS-012` | [src/components/booking/date-picker.tsx:60](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/booking/date-picker.tsx#L60) | Cannot verify date-fns#eachDayOfInterval start, end |
| 47 | `NEXT-HANDLER-001` | [src/app/api/agent/cron/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/agent/cron/route.ts#L6) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [src/app/api/agent/cron/route.ts:54](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/agent/cron/route.ts#L54) | Unresolved result for GET |
| 49 | `NEXT-HANDLER-001` | [src/app/api/agent/route.ts:11](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/agent/route.ts#L11) | Unresolved result flow for POST |
| 50 | `NEXT-HANDLER-001` | [src/app/api/agent/runs/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/agent/runs/route.ts#L4) | Unresolved result flow for GET |
| 51 | `NEXT-HANDLER-001` | [src/app/api/analytics/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/analytics/route.ts#L4) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [src/app/api/auth/me/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/auth/me/route.ts#L5) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [src/app/api/auth/role/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/auth/role/route.ts#L7) | Unresolved result flow for POST |
| 54 | `NEXT-HANDLER-001` | [src/app/api/availability/overrides/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/availability/overrides/route.ts#L5) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [src/app/api/availability/overrides/route.ts:35](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/availability/overrides/route.ts#L35) | Unresolved result flow for POST |
| 56 | `NEXT-HANDLER-001` | [src/app/api/availability/overrides/route.ts:61](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/availability/overrides/route.ts#L61) | Unresolved result flow for DELETE |
| 57 | `NEXT-HANDLER-001` | [src/app/api/availability/route.ts:13](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/availability/route.ts#L13) | Unresolved result flow for GET |
| 58 | `NEXT-HANDLER-001` | [src/app/api/availability/route.ts:44](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/availability/route.ts#L44) | Unresolved result flow for PUT |
| 59 | `NEXT-HANDLER-001` | [src/app/api/billing/checkout/route.ts:14](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/billing/checkout/route.ts#L14) | Unresolved result flow for POST |
| 60 | `NEXT-HANDLER-001` | [src/app/api/billing/portal/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/billing/portal/route.ts#L6) | Unresolved result flow for POST |
| 61 | `NEXT-HANDLER-001` | [src/app/api/billing/subscription/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/billing/subscription/route.ts#L6) | Unresolved result flow for GET |
| 62 | `NEXT-HANDLER-001` | [src/app/api/booking/availability/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/availability/route.ts#L4) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [src/app/api/booking/cancel/route.ts:8](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/cancel/route.ts#L8) | Unresolved result flow for POST |
| 64 | `NEXT-HANDLER-001` | [src/app/api/booking/confirm/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/confirm/route.ts#L4) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [src/app/api/booking/lookup/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/lookup/route.ts#L5) | Unresolved result flow for GET |
| 66 | `NEXT-HANDLER-001` | [src/app/api/booking/route.ts:10](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/route.ts#L10) | Unresolved result flow for POST |
| 67 | `NEXT-HANDLER-001` | [src/app/api/booking/version/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/version/route.ts#L5) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [src/app/api/candidate-availability/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidate-availability/route.ts#L6) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [src/app/api/candidate-availability/route.ts:24](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidate-availability/route.ts#L24) | Unresolved result flow for PUT |
| 70 | `NEXT-HANDLER-001` | [src/app/api/candidates/\[id\]/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 71 | `NEXT-HANDLER-001` | [src/app/api/candidates/bulk/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/bulk/route.ts#L7) | Unresolved result flow for POST |
| 72 | `NEXT-HANDLER-001` | [src/app/api/candidates/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/route.ts#L6) | Unresolved result flow for PUT |
| 73 | `NEXT-HANDLER-001` | [src/app/api/candidates/route.ts:36](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/route.ts#L36) | Unresolved result flow for DELETE |
| 74 | `NEXT-HANDLER-001` | [src/app/api/candidates/route.ts:58](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/route.ts#L58) | Unresolved result flow for GET |
| 75 | `NEXT-HANDLER-001` | [src/app/api/candidates/route.ts:96](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/route.ts#L96) | Unresolved result flow for POST |
| 76 | `NEXT-HANDLER-001` | [src/app/api/candidates/send-booking-link/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/send-booking-link/route.ts#L6) | Unresolved result flow for POST |
| 77 | `NEXT-HANDLER-001` | [src/app/api/candidates/send-template/route.ts:55](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/send-template/route.ts#L55) | Unresolved result flow for POST |
| 78 | `NEXT-HANDLER-001` | [src/app/api/communications/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/communications/route.ts#L5) | Unresolved result flow for POST |
| 79 | `NEXT-HANDLER-001` | [src/app/api/credential-check/\[id\]/ai-review/route.ts:8](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/ai-review/route.ts#L8) | Unresolved result flow for POST |
| 80 | `NEXT-HANDLER-001` | [src/app/api/credential-check/\[id\]/nursys-pdf/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/nursys-pdf/route.ts#L6) | Unresolved result flow for GET |
| 81 | `NEXT-HANDLER-001` | [src/app/api/credential-check/\[id\]/report/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/report/route.ts#L16) | Unresolved result flow for GET |
| 82 | `NEXT-HANDLER-001` | [src/app/api/credential-check/\[id\]/review/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/review/route.ts#L6) | Unresolved result flow for POST |
| 83 | `NEXT-HANDLER-001` | [src/app/api/credential-check/\[id\]/review/route.ts:43](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/review/route.ts#L43) | Unresolved result flow for DELETE |
| 84 | `NEXT-HANDLER-001` | [src/app/api/credential-check/\[id\]/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 85 | `NEXT-HANDLER-001` | [src/app/api/credential-check/\[id\]/route.ts:46](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/route.ts#L46) | Unresolved result flow for DELETE |
| 86 | `NEXT-HANDLER-001` | [src/app/api/credential-check/\[id\]/verify/route.ts:23](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/verify/route.ts#L23) | Unresolved result flow for POST |
| 87 | `NEXT-HANDLER-001` | [src/app/api/credential-check/candidates/route.ts:12](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/candidates/route.ts#L12) | Unresolved result flow for GET |
| 88 | `NEXT-HANDLER-001` | [src/app/api/credential-check/parse-csv/route.ts:8](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/parse-csv/route.ts#L8) | Unresolved result flow for POST |
| 89 | `NEXT-HANDLER-001` | [src/app/api/credential-check/parse-resume/route.ts:8](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/parse-resume/route.ts#L8) | Unresolved result flow for POST |
| 90 | `NEXT-HANDLER-001` | [src/app/api/credential-check/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/route.ts#L6) | Unresolved result flow for GET |
| 91 | `NEXT-HANDLER-001` | [src/app/api/credential-check/route.ts:34](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/route.ts#L34) | Unresolved result flow for POST |
| 92 | `NEXT-HANDLER-001` | [src/app/api/dashboard/top-matches/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/dashboard/top-matches/route.ts#L4) | Unresolved result flow for GET |
| 93 | `NEXT-HANDLER-001` | [src/app/api/google-calendar/callback/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/google-calendar/callback/route.ts#L4) | Unresolved result flow for GET |
| 94 | `NEXT-HANDLER-001` | [src/app/api/google-calendar/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/google-calendar/route.ts#L5) | Unresolved result flow for GET |
| 95 | `NEXT-HANDLER-001` | [src/app/api/google-calendar/route.ts:12](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/google-calendar/route.ts#L12) | Unresolved result flow for POST |
| 96 | `NEXT-HANDLER-001` | [src/app/api/google-calendar/route.ts:24](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/google-calendar/route.ts#L24) | Unresolved result flow for DELETE |
| 97 | `NEXT-HANDLER-001` | [src/app/api/interviews/\[id\]/deepgram-token/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/deepgram-token/route.ts#L7) | Unresolved result flow for GET |
| 98 | `NEXT-HANDLER-001` | [src/app/api/interviews/\[id\]/deepgram-token/route.ts:54](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/deepgram-token/route.ts#L54) | Unresolved result flow for POST |
| 99 | `NEXT-HANDLER-001` | [src/app/api/interviews/\[id\]/notes/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/notes/route.ts#L7) | Unresolved result flow for POST |
| 100 | `NEXT-HANDLER-001` | [src/app/api/interviews/\[id\]/notes/route.ts:87](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/notes/route.ts#L87) | Unresolved result flow for GET |
| 101 | `NEXT-HANDLER-001` | [src/app/api/interviews/\[id\]/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 102 | `NEXT-HANDLER-001` | [src/app/api/interviews/\[id\]/route.ts:64](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/route.ts#L64) | Unresolved result flow for GET |
| 103 | `NEXT-HANDLER-001` | [src/app/api/interviews/\[id\]/summary/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/summary/route.ts#L7) | Unresolved result flow for POST |
| 104 | `NEXT-HANDLER-001` | [src/app/api/interviews/\[id\]/summary/route.ts:123](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/summary/route.ts#L123) | Unresolved result flow for GET |
| 105 | `NEXT-HANDLER-001` | [src/app/api/interviews/\[id\]/transcript/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/transcript/route.ts#L6) | Unresolved result flow for GET |
| 106 | `NEXT-HANDLER-001` | [src/app/api/interviews/email/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/email/route.ts#L6) | Unresolved result flow for POST |
| 107 | `NEXT-HANDLER-001` | [src/app/api/interviews/reminder/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/reminder/route.ts#L7) | Unresolved result flow for POST |
| 108 | `NEXT-HANDLER-001` | [src/app/api/interviews/route.ts:9](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/route.ts#L9) | Unresolved result flow for DELETE |
| 109 | `NEXT-HANDLER-001` | [src/app/api/interviews/route.ts:104](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/route.ts#L104) | Unresolved result flow for GET |
| 110 | `NEXT-HANDLER-001` | [src/app/api/interviews/route.ts:160](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/route.ts#L160) | Unresolved result flow for POST |
| 111 | `NEXT-HANDLER-001` | [src/app/api/interviews/slots/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/slots/route.ts#L5) | Unresolved result flow for GET |
| 112 | `NEXT-HANDLER-001` | [src/app/api/jobs/auto-apply/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/auto-apply/route.ts#L5) | Unresolved result flow for POST |
| 113 | `NEXT-HANDLER-001` | [src/app/api/jobs/board/apply/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/board/apply/route.ts#L5) | Unresolved result flow for DELETE |
| 114 | `NEXT-HANDLER-001` | [src/app/api/jobs/board/apply/route.ts:30](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/board/apply/route.ts#L30) | Unresolved result flow for POST |
| 115 | `NEXT-HANDLER-001` | [src/app/api/jobs/board/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/board/route.ts#L6) | Unresolved result flow for GET |
| 116 | `NEXT-HANDLER-001` | [src/app/api/jobs/match/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/match/route.ts#L6) | Unresolved result flow for POST |
| 117 | `NEXT-HANDLER-001` | [src/app/api/jobs/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/route.ts#L6) | Unresolved result flow for GET |
| 118 | `NEXT-HANDLER-001` | [src/app/api/jobs/route.ts:40](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/route.ts#L40) | Unresolved result flow for POST |
| 119 | `NEXT-HANDLER-001` | [src/app/api/jobs/route.ts:68](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/route.ts#L68) | Unresolved result flow for PUT |
| 120 | `NEXT-HANDLER-001` | [src/app/api/jobs/route.ts:98](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/route.ts#L98) | Unresolved result flow for DELETE |
| 121 | `NEXT-HANDLER-001` | [src/app/api/matching/\[jobId\]/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/matching/%5BjobId%5D/route.ts#L7) | Unresolved result flow for GET |
| 122 | `NEXT-HANDLER-001` | [src/app/api/matching/\[jobId\]/route.ts:55](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/matching/%5BjobId%5D/route.ts#L55) | Unresolved result flow for POST |
| 123 | `NEXT-HANDLER-001` | [src/app/api/microsoft-calendar/callback/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/microsoft-calendar/callback/route.ts#L4) | Unresolved result flow for GET |
| 124 | `NEXT-HANDLER-001` | [src/app/api/microsoft-calendar/route.ts:9](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/microsoft-calendar/route.ts#L9) | Unresolved result flow for GET |
| 125 | `NEXT-HANDLER-001` | [src/app/api/microsoft-calendar/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/microsoft-calendar/route.ts#L16) | Unresolved result flow for POST |
| 126 | `NEXT-HANDLER-001` | [src/app/api/microsoft-calendar/route.ts:31](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/microsoft-calendar/route.ts#L31) | Unresolved result flow for DELETE |
| 127 | `NEXT-HANDLER-001` | [src/app/api/preferences/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/preferences/route.ts#L5) | Unresolved result flow for GET |
| 128 | `NEXT-HANDLER-001` | [src/app/api/preferences/route.ts:17](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/preferences/route.ts#L17) | Unresolved result flow for POST |
| 129 | `NEXT-HANDLER-001` | [src/app/api/profile/certifications/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/certifications/route.ts#L16) | Unresolved result flow for POST |
| 130 | `NEXT-HANDLER-001` | [src/app/api/profile/certifications/route.ts:42](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/certifications/route.ts#L42) | Unresolved result flow for PUT |
| 131 | `NEXT-HANDLER-001` | [src/app/api/profile/certifications/route.ts:73](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/certifications/route.ts#L73) | Unresolved result flow for DELETE |
| 132 | `NEXT-HANDLER-001` | [src/app/api/profile/education/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/education/route.ts#L16) | Unresolved result flow for POST |
| 133 | `NEXT-HANDLER-001` | [src/app/api/profile/education/route.ts:43](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/education/route.ts#L43) | Unresolved result flow for PUT |
| 134 | `NEXT-HANDLER-001` | [src/app/api/profile/education/route.ts:75](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/education/route.ts#L75) | Unresolved result flow for DELETE |
| 135 | `NEXT-HANDLER-001` | [src/app/api/profile/experience/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/experience/route.ts#L16) | Unresolved result flow for POST |
| 136 | `NEXT-HANDLER-001` | [src/app/api/profile/experience/route.ts:44](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/experience/route.ts#L44) | Unresolved result flow for PUT |
| 137 | `NEXT-HANDLER-001` | [src/app/api/profile/experience/route.ts:78](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/experience/route.ts#L78) | Unresolved result flow for DELETE |
| 138 | `NEXT-HANDLER-001` | [src/app/api/profile/licenses/route.ts:15](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/licenses/route.ts#L15) | Unresolved result flow for POST |
| 139 | `NEXT-HANDLER-001` | [src/app/api/profile/licenses/route.ts:46](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/licenses/route.ts#L46) | Unresolved result flow for PUT |
| 140 | `NEXT-HANDLER-001` | [src/app/api/profile/licenses/route.ts:79](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/licenses/route.ts#L79) | Unresolved result flow for DELETE |
| 141 | `NEXT-HANDLER-001` | [src/app/api/profile/parse-resume/route.ts:8](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/parse-resume/route.ts#L8) | Unresolved result flow for POST |
| 142 | `NEXT-HANDLER-001` | [src/app/api/profile/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/route.ts#L7) | Unresolved result flow for GET |
| 143 | `NEXT-HANDLER-001` | [src/app/api/profile/route.ts:30](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/route.ts#L30) | Unresolved result flow for PUT |
| 144 | `NEXT-HANDLER-001` | [src/app/api/profile/skills/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/skills/route.ts#L16) | Unresolved result flow for POST |
| 145 | `NEXT-HANDLER-001` | [src/app/api/profile/skills/route.ts:38](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/skills/route.ts#L38) | Unresolved result flow for DELETE |
| 146 | `NEXT-HANDLER-001` | [src/app/api/screening/\[interviewId\]/chat/route.ts:42](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/screening/%5BinterviewId%5D/chat/route.ts#L42) | Unresolved result flow for POST |
| 147 | `NEXT-HANDLER-001` | [src/app/api/screening/\[interviewId\]/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/screening/%5BinterviewId%5D/route.ts#L5) | Unresolved result flow for GET |
| 148 | `NEXT-HANDLER-001` | [src/app/api/settings/connectors/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/settings/connectors/route.ts#L16) | Unresolved result flow for GET |
| 149 | `NEXT-HANDLER-001` | [src/app/api/settings/route.ts:10](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/settings/route.ts#L10) | Unresolved result flow for GET |
| 150 | `NEXT-HANDLER-001` | [src/app/api/settings/route.ts:20](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/settings/route.ts#L20) | Unresolved result flow for PUT |
| 151 | `NEXT-HANDLER-001` | [src/app/api/settings/usage/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/settings/usage/route.ts#L4) | Unresolved result flow for GET |
| 152 | `NEXT-HANDLER-001` | [src/app/api/stripe/webhook/route.ts:81](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/stripe/webhook/route.ts#L81) | Unresolved result flow for POST |
| 153 | `NEXT-IMAGE-001` | [src/app/(dashboard)/calendar/page.tsx:1008](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1008) | Cannot verify next/image#default width, height |
| 154 | `NEXT-IMAGE-001` | [src/app/(dashboard)/calendar/page.tsx:1041](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1041) | Cannot verify next/image#default width, height |
| 155 | `NEXT-IMAGE-001` | [src/app/(dashboard)/calendar/page.tsx:1186](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/calendar/page.tsx#L1186) | Cannot verify next/image#default width, height |
| 156 | `NEXT-IMAGE-001` | [src/app/(dashboard)/settings/page.tsx:553](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/settings/page.tsx#L553) | Cannot verify next/image#default width, height |
| 157 | `NEXT-IMAGE-001` | [src/app/(dashboard)/settings/page.tsx:605](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/settings/page.tsx#L605) | Cannot verify next/image#default width, height |
| 158 | `NEXT-IMAGE-001` | [src/app/(dashboard)/settings/page.tsx:789](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/settings/page.tsx#L789) | Cannot verify next/image#default width, height |
| 159 | `NEXT-ISR-001` | [src/app/api/agent/cron/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/agent/cron/route.ts#L6) | Unresolved invocation target |
| 160 | `NEXT-ISR-001` | [src/app/api/agent/cron/route.ts:53](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/agent/cron/route.ts#L53) | Unresolved invocation target |
| 161 | `NEXT-ISR-001` | [src/app/api/agent/route.ts:11](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/agent/route.ts#L11) | Unsupported invocation path |
| 162 | `NEXT-ISR-001` | [src/app/api/agent/runs/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/agent/runs/route.ts#L4) | Unresolved invocation target |
| 163 | `NEXT-ISR-001` | [src/app/api/analytics/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/analytics/route.ts#L4) | Unsupported invocation path |
| 164 | `NEXT-ISR-001` | [src/app/api/auth/me/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/auth/me/route.ts#L5) | Unresolved invocation target |
| 165 | `NEXT-ISR-001` | [src/app/api/auth/role/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/auth/role/route.ts#L7) | Unresolved invocation target |
| 166 | `NEXT-ISR-001` | [src/app/api/availability/overrides/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/availability/overrides/route.ts#L5) | Unresolved invocation target |
| 167 | `NEXT-ISR-001` | [src/app/api/availability/overrides/route.ts:35](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/availability/overrides/route.ts#L35) | Unsupported invocation path |
| 168 | `NEXT-ISR-001` | [src/app/api/availability/overrides/route.ts:61](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/availability/overrides/route.ts#L61) | Unsupported invocation path |
| 169 | `NEXT-ISR-001` | [src/app/api/availability/route.ts:13](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/availability/route.ts#L13) | Unsupported invocation path |
| 170 | `NEXT-ISR-001` | [src/app/api/availability/route.ts:44](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/availability/route.ts#L44) | Unsupported invocation path |
| 171 | `NEXT-ISR-001` | [src/app/api/billing/checkout/route.ts:14](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/billing/checkout/route.ts#L14) | Unsupported invocation path |
| 172 | `NEXT-ISR-001` | [src/app/api/billing/portal/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/billing/portal/route.ts#L6) | Unsupported invocation path |
| 173 | `NEXT-ISR-001` | [src/app/api/billing/subscription/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/billing/subscription/route.ts#L6) | Unsupported invocation path |
| 174 | `NEXT-ISR-001` | [src/app/api/booking/availability/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/availability/route.ts#L4) | Unsupported invocation path |
| 175 | `NEXT-ISR-001` | [src/app/api/booking/cancel/route.ts:8](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/cancel/route.ts#L8) | Unsupported invocation path |
| 176 | `NEXT-ISR-001` | [src/app/api/booking/confirm/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/confirm/route.ts#L4) | Unsupported invocation path |
| 177 | `NEXT-ISR-001` | [src/app/api/booking/lookup/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/lookup/route.ts#L5) | Unsupported invocation path |
| 178 | `NEXT-ISR-001` | [src/app/api/booking/route.ts:10](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/route.ts#L10) | Unsupported invocation path |
| 179 | `NEXT-ISR-001` | [src/app/api/booking/version/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/booking/version/route.ts#L5) | Unsupported invocation path |
| 180 | `NEXT-ISR-001` | [src/app/api/candidate-availability/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidate-availability/route.ts#L6) | Unsupported invocation path |
| 181 | `NEXT-ISR-001` | [src/app/api/candidate-availability/route.ts:24](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidate-availability/route.ts#L24) | Unsupported invocation path |
| 182 | `NEXT-ISR-001` | [src/app/api/candidates/\[id\]/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 183 | `NEXT-ISR-001` | [src/app/api/candidates/bulk/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/bulk/route.ts#L7) | Unsupported invocation path |
| 184 | `NEXT-ISR-001` | [src/app/api/candidates/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/route.ts#L6) | Unsupported invocation path |
| 185 | `NEXT-ISR-001` | [src/app/api/candidates/route.ts:36](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/route.ts#L36) | Unsupported invocation path |
| 186 | `NEXT-ISR-001` | [src/app/api/candidates/route.ts:58](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/route.ts#L58) | Unsupported invocation path |
| 187 | `NEXT-ISR-001` | [src/app/api/candidates/route.ts:96](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/route.ts#L96) | Unsupported invocation path |
| 188 | `NEXT-ISR-001` | [src/app/api/candidates/send-booking-link/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/send-booking-link/route.ts#L6) | Unsupported invocation path |
| 189 | `NEXT-ISR-001` | [src/app/api/candidates/send-template/route.ts:55](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/candidates/send-template/route.ts#L55) | Unsupported invocation path |
| 190 | `NEXT-ISR-001` | [src/app/api/communications/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/communications/route.ts#L5) | Unsupported invocation path |
| 191 | `NEXT-ISR-001` | [src/app/api/credential-check/\[id\]/ai-review/route.ts:8](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/ai-review/route.ts#L8) | Unresolved invocation target |
| 192 | `NEXT-ISR-001` | [src/app/api/credential-check/\[id\]/nursys-pdf/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/nursys-pdf/route.ts#L6) | Unresolved invocation target |
| 193 | `NEXT-ISR-001` | [src/app/api/credential-check/\[id\]/report/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/report/route.ts#L16) | Unsupported invocation expression |
| 194 | `NEXT-ISR-001` | [src/app/api/credential-check/\[id\]/review/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/review/route.ts#L6) | Unresolved invocation target |
| 195 | `NEXT-ISR-001` | [src/app/api/credential-check/\[id\]/review/route.ts:43](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/review/route.ts#L43) | Unresolved invocation target |
| 196 | `NEXT-ISR-001` | [src/app/api/credential-check/\[id\]/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 197 | `NEXT-ISR-001` | [src/app/api/credential-check/\[id\]/route.ts:46](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/route.ts#L46) | Unresolved invocation target |
| 198 | `NEXT-ISR-001` | [src/app/api/credential-check/\[id\]/verify/route.ts:23](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/%5Bid%5D/verify/route.ts#L23) | Unresolved invocation target |
| 199 | `NEXT-ISR-001` | [src/app/api/credential-check/candidates/route.ts:12](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/candidates/route.ts#L12) | Unsupported invocation path |
| 200 | `NEXT-ISR-001` | [src/app/api/credential-check/parse-csv/route.ts:8](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/parse-csv/route.ts#L8) | Unsupported invocation path |
| 201 | `NEXT-ISR-001` | [src/app/api/credential-check/parse-resume/route.ts:8](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/parse-resume/route.ts#L8) | Unsupported invocation path |
| 202 | `NEXT-ISR-001` | [src/app/api/credential-check/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/route.ts#L6) | Unresolved invocation target |
| 203 | `NEXT-ISR-001` | [src/app/api/credential-check/route.ts:34](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/credential-check/route.ts#L34) | Unsupported invocation path |
| 204 | `NEXT-ISR-001` | [src/app/api/dashboard/top-matches/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/dashboard/top-matches/route.ts#L4) | Unsupported invocation path |
| 205 | `NEXT-ISR-001` | [src/app/api/google-calendar/callback/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/google-calendar/callback/route.ts#L4) | Unresolved invocation target |
| 206 | `NEXT-ISR-001` | [src/app/api/google-calendar/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/google-calendar/route.ts#L5) | Unresolved invocation target |
| 207 | `NEXT-ISR-001` | [src/app/api/google-calendar/route.ts:12](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/google-calendar/route.ts#L12) | Unresolved invocation target |
| 208 | `NEXT-ISR-001` | [src/app/api/google-calendar/route.ts:24](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/google-calendar/route.ts#L24) | Unresolved invocation target |
| 209 | `NEXT-ISR-001` | [src/app/api/interviews/\[id\]/deepgram-token/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/deepgram-token/route.ts#L7) | Unresolved invocation target |
| 210 | `NEXT-ISR-001` | [src/app/api/interviews/\[id\]/deepgram-token/route.ts:54](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/deepgram-token/route.ts#L54) | Unresolved invocation target |
| 211 | `NEXT-ISR-001` | [src/app/api/interviews/\[id\]/notes/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/notes/route.ts#L7) | Unresolved invocation target |
| 212 | `NEXT-ISR-001` | [src/app/api/interviews/\[id\]/notes/route.ts:87](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/notes/route.ts#L87) | Unresolved invocation target |
| 213 | `NEXT-ISR-001` | [src/app/api/interviews/\[id\]/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 214 | `NEXT-ISR-001` | [src/app/api/interviews/\[id\]/route.ts:64](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/route.ts#L64) | Unsupported invocation path |
| 215 | `NEXT-ISR-001` | [src/app/api/interviews/\[id\]/summary/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/summary/route.ts#L7) | Unresolved invocation target |
| 216 | `NEXT-ISR-001` | [src/app/api/interviews/\[id\]/summary/route.ts:123](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/summary/route.ts#L123) | Unresolved invocation target |
| 217 | `NEXT-ISR-001` | [src/app/api/interviews/\[id\]/transcript/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/%5Bid%5D/transcript/route.ts#L6) | Unresolved invocation target |
| 218 | `NEXT-ISR-001` | [src/app/api/interviews/email/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/email/route.ts#L6) | Unresolved invocation target |
| 219 | `NEXT-ISR-001` | [src/app/api/interviews/reminder/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/reminder/route.ts#L7) | Unsupported invocation path |
| 220 | `NEXT-ISR-001` | [src/app/api/interviews/route.ts:9](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/route.ts#L9) | Unsupported invocation path |
| 221 | `NEXT-ISR-001` | [src/app/api/interviews/route.ts:104](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/route.ts#L104) | Unsupported invocation path |
| 222 | `NEXT-ISR-001` | [src/app/api/interviews/route.ts:160](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/route.ts#L160) | Unsupported invocation path |
| 223 | `NEXT-ISR-001` | [src/app/api/interviews/slots/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/interviews/slots/route.ts#L5) | Unsupported invocation path |
| 224 | `NEXT-ISR-001` | [src/app/api/jobs/auto-apply/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/auto-apply/route.ts#L5) | Unsupported invocation path |
| 225 | `NEXT-ISR-001` | [src/app/api/jobs/board/apply/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/board/apply/route.ts#L5) | Unsupported invocation path |
| 226 | `NEXT-ISR-001` | [src/app/api/jobs/board/apply/route.ts:30](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/board/apply/route.ts#L30) | Unsupported invocation path |
| 227 | `NEXT-ISR-001` | [src/app/api/jobs/board/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/board/route.ts#L6) | Unsupported invocation path |
| 228 | `NEXT-ISR-001` | [src/app/api/jobs/match/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/match/route.ts#L6) | Unsupported invocation path |
| 229 | `NEXT-ISR-001` | [src/app/api/jobs/route.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/route.ts#L6) | Unsupported invocation path |
| 230 | `NEXT-ISR-001` | [src/app/api/jobs/route.ts:40](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/route.ts#L40) | Unsupported invocation path |
| 231 | `NEXT-ISR-001` | [src/app/api/jobs/route.ts:68](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/route.ts#L68) | Unsupported invocation path |
| 232 | `NEXT-ISR-001` | [src/app/api/jobs/route.ts:98](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/jobs/route.ts#L98) | Unsupported invocation path |
| 233 | `NEXT-ISR-001` | [src/app/api/matching/\[jobId\]/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/matching/%5BjobId%5D/route.ts#L7) | Unresolved invocation target |
| 234 | `NEXT-ISR-001` | [src/app/api/matching/\[jobId\]/route.ts:55](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/matching/%5BjobId%5D/route.ts#L55) | Unsupported invocation path |
| 235 | `NEXT-ISR-001` | [src/app/api/microsoft-calendar/callback/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/microsoft-calendar/callback/route.ts#L4) | Unresolved invocation target |
| 236 | `NEXT-ISR-001` | [src/app/api/microsoft-calendar/route.ts:9](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/microsoft-calendar/route.ts#L9) | Unresolved invocation target |
| 237 | `NEXT-ISR-001` | [src/app/api/microsoft-calendar/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/microsoft-calendar/route.ts#L16) | Unresolved invocation target |
| 238 | `NEXT-ISR-001` | [src/app/api/microsoft-calendar/route.ts:31](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/microsoft-calendar/route.ts#L31) | Unresolved invocation target |
| 239 | `NEXT-ISR-001` | [src/app/api/preferences/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/preferences/route.ts#L5) | Unresolved invocation target |
| 240 | `NEXT-ISR-001` | [src/app/api/preferences/route.ts:17](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/preferences/route.ts#L17) | Unresolved invocation target |
| 241 | `NEXT-ISR-001` | [src/app/api/profile/certifications/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/certifications/route.ts#L16) | Unresolved invocation target |
| 242 | `NEXT-ISR-001` | [src/app/api/profile/certifications/route.ts:42](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/certifications/route.ts#L42) | Unresolved invocation target |
| 243 | `NEXT-ISR-001` | [src/app/api/profile/certifications/route.ts:73](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/certifications/route.ts#L73) | Unresolved invocation target |
| 244 | `NEXT-ISR-001` | [src/app/api/profile/education/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/education/route.ts#L16) | Unresolved invocation target |
| 245 | `NEXT-ISR-001` | [src/app/api/profile/education/route.ts:43](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/education/route.ts#L43) | Unresolved invocation target |
| 246 | `NEXT-ISR-001` | [src/app/api/profile/education/route.ts:75](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/education/route.ts#L75) | Unresolved invocation target |
| 247 | `NEXT-ISR-001` | [src/app/api/profile/experience/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/experience/route.ts#L16) | Unresolved invocation target |
| 248 | `NEXT-ISR-001` | [src/app/api/profile/experience/route.ts:44](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/experience/route.ts#L44) | Unresolved invocation target |
| 249 | `NEXT-ISR-001` | [src/app/api/profile/experience/route.ts:78](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/experience/route.ts#L78) | Unresolved invocation target |
| 250 | `NEXT-ISR-001` | [src/app/api/profile/licenses/route.ts:15](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/licenses/route.ts#L15) | Unresolved invocation target |
| 251 | `NEXT-ISR-001` | [src/app/api/profile/licenses/route.ts:46](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/licenses/route.ts#L46) | Unresolved invocation target |
| 252 | `NEXT-ISR-001` | [src/app/api/profile/licenses/route.ts:79](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/licenses/route.ts#L79) | Unresolved invocation target |
| 253 | `NEXT-ISR-001` | [src/app/api/profile/parse-resume/route.ts:8](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/parse-resume/route.ts#L8) | Unsupported invocation path |
| 254 | `NEXT-ISR-001` | [src/app/api/profile/route.ts:7](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/route.ts#L7) | Unresolved invocation target |
| 255 | `NEXT-ISR-001` | [src/app/api/profile/route.ts:30](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/route.ts#L30) | Unresolved invocation target |
| 256 | `NEXT-ISR-001` | [src/app/api/profile/skills/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/skills/route.ts#L16) | Unresolved invocation target |
| 257 | `NEXT-ISR-001` | [src/app/api/profile/skills/route.ts:38](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/profile/skills/route.ts#L38) | Unresolved invocation target |
| 258 | `NEXT-ISR-001` | [src/app/api/screening/\[interviewId\]/chat/route.ts:42](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/screening/%5BinterviewId%5D/chat/route.ts#L42) | Unresolved invocation target |
| 259 | `NEXT-ISR-001` | [src/app/api/screening/\[interviewId\]/route.ts:5](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/screening/%5BinterviewId%5D/route.ts#L5) | Unresolved invocation target |
| 260 | `NEXT-ISR-001` | [src/app/api/settings/connectors/route.ts:16](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/settings/connectors/route.ts#L16) | Unsupported invocation path |
| 261 | `NEXT-ISR-001` | [src/app/api/settings/route.ts:10](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/settings/route.ts#L10) | Unsupported invocation path |
| 262 | `NEXT-ISR-001` | [src/app/api/settings/route.ts:20](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/settings/route.ts#L20) | Unsupported invocation path |
| 263 | `NEXT-ISR-001` | [src/app/api/settings/usage/route.ts:4](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/settings/usage/route.ts#L4) | Unsupported invocation path |
| 264 | `NEXT-ISR-001` | [src/app/api/stripe/webhook/route.ts:81](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/api/stripe/webhook/route.ts#L81) | Unsupported invocation path |
| 265 | `NEXT-LINK-001` | [src/app/(dashboard)/page.tsx:255](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/page.tsx#L255) | Cannot verify next/link#default href, as |
| 266 | `NEXT-LINK-001` | [src/app/(dashboard)/page.tsx:286](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/page.tsx#L286) | Cannot verify next/link#default href, as |
| 267 | `NEXT-LINK-001` | [src/app/(dashboard)/page.tsx:490](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/app/%28dashboard%29/page.tsx#L490) | Cannot verify next/link#default href, as |
| 268 | `NEXT-LINK-001` | [src/components/candidate-dashboard.tsx:362](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/candidate-dashboard.tsx#L362) | Cannot verify next/link#default href, as |
| 269 | `NEXT-LINK-001` | [src/components/sidebar.tsx:168](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/components/sidebar.tsx#L168) | Cannot verify next/link#default href, as |
| 270 | `RESEND-004` | [mcps/resend-email/src/index.ts:33](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/mcps/resend-email/src/index.ts#L33) | Unresolved argument of resend#Resend |
| 271 | `RESEND-004` | [mcps/resend-email/src/transports/http.ts:81](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/mcps/resend-email/src/transports/http.ts#L81) | Unresolved argument of resend#Resend |
| 272 | `RESEND-004` | [src/lib/sendgrid.ts:6](https://github.com/khangpt2k6/-CaresLink/blob/8a64b4efe8a8599bed0d24b55e011140fbcc7927/src/lib/sendgrid.ts#L6) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 363 | 223 | 994 |
| `react` | 19.2.4 | 0 | 219 | 0 | 0 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 195 |
| `zod` | 4.3.6 | 0 | 186 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 11 | 46 | 0 |
| `@anthropic-ai/sdk` | 0.78.0 | 0 | 0 | 0 | 32 |
| `bullmq` | 5.71.0 | 0 | 0 | 0 | 32 |
| `vitest` | 3.2.4, 4.1.0 | 0 | 0 | 0 | 30 |
| `playwright` | 1.59.1 | 0 | 25 | 0 | 0 |
| `@clerk/nextjs` | 7.0.4 | 1 | 8 | 0 | 0 |
| `ioredis` | 5.10.1 | 0 | 0 | 0 | 6 |
| `stripe` | 22.0.1 | 0 | 0 | 0 | 5 |
| `resend` | 6.9.3 | 0 | 1 | 3 | 0 |
| `express` | 5.2.1 | 0 | 1 | 0 | 0 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **814** | **272** | **1,294** |

<details>
<summary>Results by rule (89 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 4 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 4 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 6 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 6 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 6 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 6 |
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 4 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 0 | 4 |
| [`BULLMQ-005`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1399-L1408) | 0 | 0 | 0 | 4 |
| [`BULLMQ-006`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 4 |
| [`BULLMQ-007`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1377-L1385) | 0 | 0 | 0 | 4 |
| [`BULLMQ-008`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/docs/gitbook/changelog.md#L438-L438) | 0 | 0 | 0 | 4 |
| [`BULLMQ-016`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 4 |
| [`BULLMQ-017`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/job.ts#L1334-L1360) | 0 | 0 | 0 | 4 |
| [`CLERK-NEXT-005`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) | 1 | 0 | 0 | 0 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 6 | 0 | 0 |
| [`CLERK-NEXT-008`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/clerkClient.ts#L13-L36) | 0 | 2 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 8 | 35 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 3 | 6 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 5 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 317 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 97 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 317 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 54 | 0 | 22 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 11 | 0 | 27 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 3 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 23 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 106 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 6 | 26 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 106 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 24 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 38 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 111 | 0 | 27 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 106 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 106 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 0 | 35 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 5 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 17 | 0 | 0 |
| [`PRISMA-004`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 0 | 9 |
| [`PRISMA-009`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L762-L766) | 0 | 0 | 0 | 9 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 24 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 24 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 0 | 0 | 9 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 24 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 24 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 24 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 24 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 24 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 88 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 120 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 3 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 0 | 1 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 0 | 1 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 0 | 1 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 5 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 11 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 13 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 14 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 17 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 141 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.78.0 (rules cover 1.x), `@prisma/client` 5.22.0 (rules cover 7.x), `bullmq` 5.71.0 (rules cover 6.x), `ioredis` 5.10.1 (rules cover 6.x), `stripe` 22.0.1 (rules cover 23.x), `vitest` 3.2.4, 4.1.0 (rules cover 5.x).
- **No matching code.** The rules for `@vitejs/plugin-react`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 42 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@azure/msal-node`, `@biomejs/biome`, `@deepgram/sdk`, `@huggingface/transformers`, `@microsoft/microsoft-graph-client`, `@modelcontextprotocol/sdk`, `@tailwindcss/postcss`, `@types/adm-zip`, `@types/bcryptjs`, `@types/minimist`, `@types/node`, `@types/node-cron`, `@types/node-notifier`, `@types/react`, `@types/react-dom`, `adm-zip`, `bcryptjs`, `clsx`, `dotenv`, `eslint`, `eslint-config-next`, `framer-motion`, `googleapis`, `groq-sdk`, `html2canvas`, `jspdf`, `lucide-react`, `mammoth`, `minimist`, `node-cron`, `node-notifier`, `pdf-parse`, `prisma`, `puppeteer`, `puppeteer-extra`, `puppeteer-extra-plugin-capsolver`, `puppeteer-extra-plugin-stealth`, `react-is`, `recharts`, `tailwind-merge`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/khangpt2k6/-CaresLink.git
cd -CaresLink
git checkout 8a64b4efe8a8599bed0d24b55e011140fbcc7927
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
