# aelassas/movinin

The scan reported 3 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [aelassas/movinin](https://github.com/aelassas/movinin), "Rental Property Booking System" |
| Commit | [`596f895`](https://github.com/aelassas/movinin/tree/596f895d14cc66523271a47f1ae342b160e47ac1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 576 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,689 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 4,473 | The code follows the rule |
| Open | 170 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 43 | The rule does not concern this place or the installed version |
| **Total** | **4,689** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aelassas__movinin.csv.gz](aelassas__movinin.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `MONGOOSE-010`, 2 places

| | |
|---|---|
| Rule | `MONGOOSE-010` ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118)) |
| Severity | Warning |
| Library | `mongoose` 9.11.4 |
| Review | Confirmed by reading the code |

**Problem.** Mongoose 9 no longer supports the `background` option on Schema.prototype.index(); MongoDB dropped the option in 4.2 and the setting is ignored.

**Fix.** Remove background from index options; build indexes with a rolling migration instead.

<details>
<summary>All 2 places</summary>

- [backend/src/models/LocationValue.ts:31](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/models/LocationValue.ts#L31)
- [backend/src/models/Property.ts:149](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/models/Property.ts#L149)

</details>

### 2. Warning: `SENTRY-NODE-009`, 1 place

| | |
|---|---|
| Rule | `SENTRY-NODE-009` ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/server-utils/src/integrations/express/error-handler.ts#L75-L79)) |
| Severity | Warning |
| Library | `@sentry/node` 11.10.0 |
| Review | Confirmed by reading the code |

**Problem.** The framework error-handler setup helpers are deprecated in v11: expressIntegration(), fastifyIntegration(), koaIntegration() and hapiIntegration() capture route errors themselves. They still work but are documented for removal in the next major version.

**Fix.** Remove the setup*ErrorHandler call and configure expressIntegration({ shouldHandleError }) or fastifyIntegration({ shouldHandleError }) instead; keep your own middleware only for non-Sentry error responses.

<details>
<summary>The place</summary>

- [backend/src/app.ts:67](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L67)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 111 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 58 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 1 | Another function builds it. |
| **Total** | **170** | |

<details>
<summary>All 170 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [admin/src/components/BookingList.tsx:523](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/BookingList.tsx#L523) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [admin/src/components/BookingList.tsx:524](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/BookingList.tsx#L524) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [admin/src/components/NotificationList.tsx:221](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/NotificationList.tsx#L221) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [admin/src/components/scheduler/components/common/TodayTypo.tsx:32](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/common/TodayTypo.tsx#L32) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [admin/src/components/scheduler/components/common/TodayTypo.tsx:41](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/common/TodayTypo.tsx#L41) | Unresolved argument of date-fns#format |
| 6 | `DATEFNS-008` | [admin/src/components/scheduler/components/events/AgendaEventsList.tsx:46](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/events/AgendaEventsList.tsx#L46) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [admin/src/components/scheduler/components/events/AgendaEventsList.tsx:52](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/events/AgendaEventsList.tsx#L52) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [admin/src/components/scheduler/components/events/EventItem.tsx:69](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/events/EventItem.tsx#L69) | A condition decides whether date-fns#format runs |
| 9 | `DATEFNS-008` | [admin/src/components/scheduler/components/events/EventItem.tsx:71](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/events/EventItem.tsx#L71) | A condition decides whether date-fns#format runs |
| 10 | `DATEFNS-008` | [admin/src/components/scheduler/components/events/EventItem.tsx:90](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/events/EventItem.tsx#L90) | A condition decides whether date-fns#format runs |
| 11 | `DATEFNS-008` | [admin/src/components/scheduler/components/events/EventItem.tsx:100](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/events/EventItem.tsx#L100) | A condition decides whether date-fns#format runs |
| 12 | `DATEFNS-008` | [admin/src/components/scheduler/components/events/EventItemPopover.tsx:141](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/events/EventItemPopover.tsx#L141) | A condition decides whether date-fns#format runs |
| 13 | `DATEFNS-008` | [admin/src/components/scheduler/components/events/EventItemPopover.tsx:143](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/events/EventItemPopover.tsx#L143) | A condition decides whether date-fns#format runs |
| 14 | `DATEFNS-008` | [admin/src/components/scheduler/components/month/MonthTable.tsx:70](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/month/MonthTable.tsx#L70) | Unresolved argument of date-fns#format |
| 15 | `DATEFNS-008` | [admin/src/components/scheduler/components/month/MonthTable.tsx:71](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/month/MonthTable.tsx#L71) | Unresolved argument of date-fns#format |
| 16 | `DATEFNS-008` | [admin/src/components/scheduler/components/month/MonthTable.tsx:129](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/month/MonthTable.tsx#L129) | Unresolved argument of date-fns#format |
| 17 | `DATEFNS-008` | [admin/src/components/scheduler/components/month/MonthTable.tsx:199](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/month/MonthTable.tsx#L199) | Unresolved argument of date-fns#format |
| 18 | `DATEFNS-008` | [admin/src/components/scheduler/components/nav/DayDateBtn.tsx:42](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/nav/DayDateBtn.tsx#L42) | Unresolved argument of date-fns#format |
| 19 | `DATEFNS-008` | [admin/src/components/scheduler/components/nav/MonthDateBtn.tsx:42](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/nav/MonthDateBtn.tsx#L42) | Unresolved argument of date-fns#format |
| 20 | `DATEFNS-008` | [admin/src/components/scheduler/components/nav/WeekDateBtn.tsx:49](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/nav/WeekDateBtn.tsx#L49) | Unresolved argument of date-fns#format |
| 21 | `DATEFNS-008` | [admin/src/components/scheduler/components/nav/WeekDateBtn.tsx:49](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/nav/WeekDateBtn.tsx#L49) | Unresolved argument of date-fns#format |
| 22 | `DATEFNS-008` | [admin/src/components/scheduler/components/week/WeekTable.tsx:161](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/week/WeekTable.tsx#L161) | A condition decides whether date-fns#format runs |
| 23 | `DATEFNS-008` | [admin/src/components/scheduler/components/week/WeekTable.tsx:163](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/week/WeekTable.tsx#L163) | A condition decides whether date-fns#format runs |
| 24 | `DATEFNS-008` | [admin/src/components/scheduler/components/week/WeekTable.tsx:167](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/week/WeekTable.tsx#L167) | Unresolved argument of date-fns#format |
| 25 | `DATEFNS-008` | [admin/src/components/scheduler/components/week/WeekTable.tsx:167](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/week/WeekTable.tsx#L167) | Unresolved argument of date-fns#format |
| 26 | `DATEFNS-008` | [admin/src/components/scheduler/helpers/generals.tsx:241](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/helpers/generals.tsx#L241) | A condition decides whether date-fns#format runs |
| 27 | `DATEFNS-008` | [admin/src/components/scheduler/helpers/generals.tsx:247](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/helpers/generals.tsx#L247) | A condition decides whether date-fns#format runs |
| 28 | `DATEFNS-008` | [admin/src/components/scheduler/views/Day.tsx:167](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/views/Day.tsx#L167) | Unresolved argument of date-fns#format |
| 29 | `DATEFNS-008` | [admin/src/components/scheduler/views/Day.tsx:167](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/views/Day.tsx#L167) | Unresolved argument of date-fns#format |
| 30 | `DATEFNS-008` | [admin/src/components/scheduler/views/Day.tsx:175](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/views/Day.tsx#L175) | A condition decides whether date-fns#format runs |
| 31 | `DATEFNS-008` | [admin/src/components/scheduler/views/Day.tsx:177](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/views/Day.tsx#L177) | A condition decides whether date-fns#format runs |
| 32 | `DATEFNS-008` | [admin/src/components/scheduler/views/DayAgenda.tsx:31](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/views/DayAgenda.tsx#L31) | A condition decides whether date-fns#format runs |
| 33 | `DATEFNS-008` | [admin/src/components/scheduler/views/MonthAgenda.tsx:63](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/views/MonthAgenda.tsx#L63) | A condition decides whether date-fns#format runs |
| 34 | `DATEFNS-008` | [admin/src/components/scheduler/views/WeekAgenda.tsx:53](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/views/WeekAgenda.tsx#L53) | A condition decides whether date-fns#format runs |
| 35 | `DATEFNS-008` | [frontend/src/components/BookingList.tsx:420](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/components/BookingList.tsx#L420) | A condition decides whether date-fns#format runs |
| 36 | `DATEFNS-008` | [frontend/src/components/BookingList.tsx:421](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/components/BookingList.tsx#L421) | A condition decides whether date-fns#format runs |
| 37 | `DATEFNS-008` | [frontend/src/components/CheckoutStatus.tsx:108](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/components/CheckoutStatus.tsx#L108) | A condition decides whether date-fns#format runs |
| 38 | `DATEFNS-008` | [frontend/src/components/CheckoutStatus.tsx:109](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/components/CheckoutStatus.tsx#L109) | A condition decides whether date-fns#format runs |
| 39 | `DATEFNS-008` | [frontend/src/components/NotificationList.tsx:224](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/components/NotificationList.tsx#L224) | A condition decides whether date-fns#format runs |
| 40 | `DATEFNS-008` | [frontend/src/pages/Checkout.tsx:116](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/pages/Checkout.tsx#L116) | A condition decides whether date-fns#format runs |
| 41 | `DATEFNS-008` | [frontend/src/pages/Checkout.tsx:116](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/pages/Checkout.tsx#L116) | A condition decides whether date-fns#format runs |
| 42 | `DATEFNS-008` | [mobile/app/(screens)/checkout.tsx:442](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/app/%28screens%29/checkout.tsx#L442) | A condition decides whether date-fns#format runs |
| 43 | `DATEFNS-008` | [mobile/app/(screens)/checkout.tsx:442](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/app/%28screens%29/checkout.tsx#L442) | A condition decides whether date-fns#format runs |
| 44 | `DATEFNS-008` | [mobile/app/(screens)/checkout.tsx:592](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/app/%28screens%29/checkout.tsx#L592) | A condition decides whether date-fns#format runs |
| 45 | `DATEFNS-008` | [mobile/app/(screens)/checkout.tsx:593](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/app/%28screens%29/checkout.tsx#L593) | A condition decides whether date-fns#format runs |
| 46 | `DATEFNS-008` | [mobile/components/Booking.tsx:85](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/components/Booking.tsx#L85) | Unresolved argument of date-fns#format |
| 47 | `DATEFNS-008` | [mobile/components/Booking.tsx:86](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/components/Booking.tsx#L86) | Unresolved argument of date-fns#format |
| 48 | `DATEFNS-008` | [mobile/components/DateTimePicker.tsx:63](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/components/DateTimePicker.tsx#L63) | A condition decides whether date-fns#format runs |
| 49 | `DATEFNS-008` | [mobile/components/NotificationList.tsx:208](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/components/NotificationList.tsx#L208) | Unresolved argument of date-fns#format |
| 50 | `DATEFNS-010` | [admin/src/components/scheduler/components/month/MonthTable.tsx:69](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/components/month/MonthTable.tsx#L69) | Unresolved argument of date-fns#addDays |
| 51 | `DATEFNS-010` | [admin/src/components/scheduler/helpers/generals.tsx:155](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/helpers/generals.tsx#L155) | Unresolved argument of date-fns#addDays |
| 52 | `DATEFNS-010` | [admin/src/components/scheduler/views/Month.tsx:46](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/views/Month.tsx#L46) | Unresolved argument of date-fns#addDays |
| 53 | `DATEFNS-010` | [admin/src/components/scheduler/views/Month.tsx:52](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/views/Month.tsx#L52) | Unresolved argument of date-fns#addDays |
| 54 | `DATEFNS-010` | [admin/src/components/scheduler/views/Week.tsx:40](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/views/Week.tsx#L40) | Unresolved argument of date-fns#addDays |
| 55 | `DATEFNS-012` | [admin/src/components/scheduler/positionManger/provider.tsx:17](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/components/scheduler/positionManger/provider.tsx#L17) | Cannot verify date-fns#eachDayOfInterval start, end |
| 56 | `DATEFNS-013` | [admin/src/pages/CreateUser.tsx:182](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/pages/CreateUser.tsx#L182) | A condition decides whether date-fns#intervalToDuration runs |
| 57 | `DATEFNS-013` | [admin/src/pages/UpdateUser.tsx:144](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/src/pages/UpdateUser.tsx#L144) | A condition decides whether date-fns#intervalToDuration runs |
| 58 | `DATEFNS-013` | [frontend/src/pages/Checkout.tsx:201](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/pages/Checkout.tsx#L201) | A condition decides whether date-fns#intervalToDuration runs |
| 59 | `DATEFNS-013` | [frontend/src/pages/Settings.tsx:73](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/pages/Settings.tsx#L73) | A condition decides whether date-fns#intervalToDuration runs |
| 60 | `DATEFNS-013` | [frontend/src/pages/SignUp.tsx:136](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/pages/SignUp.tsx#L136) | A condition decides whether date-fns#intervalToDuration runs |
| 61 | `DATEFNS-013` | [mobile/app/(screens)/checkout.tsx:334](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/app/%28screens%29/checkout.tsx#L334) | A condition decides whether date-fns#intervalToDuration runs |
| 62 | `DATEFNS-013` | [mobile/app/(screens)/settings.tsx:155](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/app/%28screens%29/settings.tsx#L155) | A condition decides whether date-fns#intervalToDuration runs |
| 63 | `DATEFNS-013` | [mobile/app/(screens)/sign-up.tsx:182](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/mobile/app/%28screens%29/sign-up.tsx#L182) | A condition decides whether date-fns#intervalToDuration runs |
| 64 | `EXPRESS-005` | [backend/src/app.ts:53](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L53) | Unresolved condition argument of express#default |
| 65 | `EXPRESS-005` | [backend/src/app.ts:55](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L55) | Unresolved condition argument of express#default |
| 66 | `EXPRESS-005` | [backend/src/app.ts:56](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L56) | Unresolved condition argument of express#default |
| 67 | `EXPRESS-005` | [backend/src/app.ts:57](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L57) | Unresolved condition argument of express#default |
| 68 | `EXPRESS-005` | [backend/src/app.ts:58](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L58) | Unresolved condition argument of express#default |
| 69 | `EXPRESS-005` | [backend/src/app.ts:59](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L59) | Unresolved condition argument of express#default |
| 70 | `EXPRESS-005` | [backend/src/app.ts:60](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L60) | Unresolved condition argument of express#default |
| 71 | `EXPRESS-005` | [backend/src/app.ts:61](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L61) | Unresolved condition argument of express#default |
| 72 | `EXPRESS-005` | [backend/src/app.ts:62](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L62) | Unresolved condition argument of express#default |
| 73 | `EXPRESS-005` | [backend/src/app.ts:63](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L63) | Unresolved condition argument of express#default |
| 74 | `EXPRESS-005` | [backend/src/app.ts:64](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/app.ts#L64) | Unresolved condition argument of express#default |
| 75 | `IOREDIS-009` | [backend/src/config/redis.ts:7](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/config/redis.ts#L7) | Cannot verify ioredis#default protocol |
| 76 | `IOREDIS-010` | [backend/src/config/redis.ts:7](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/config/redis.ts#L7) | Cannot verify ioredis#default sentinels |
| 77 | `IOREDIS-016` | [backend/src/config/redis.ts:7](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/config/redis.ts#L7) | Cannot verify ioredis#default retryStrategy |
| 78 | `IOREDIS-017` | [backend/src/config/redis.ts:7](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/config/redis.ts#L7) | Cannot verify ioredis#default maxRetriesPerRequest |
| 79 | `IOREDIS-019` | [backend/src/config/redis.ts:7](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/config/redis.ts#L7) | Cannot verify ioredis#default himportFieldsets |
| 80 | `JOSE-011` | [backend/src/utils/authHelper.ts:27](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/authHelper.ts#L27) | Unresolved argument of jose#SignJWT |
| 81 | `MONGOOSE-006` | [backend/src/controllers/agencyController.ts:172](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/agencyController.ts#L172) | A condition decides whether mongoose#model runs |
| 82 | `MONGOOSE-006` | [backend/src/controllers/userController.ts:1867](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L1867) | A condition decides whether mongoose#model runs |
| 83 | `MONGOOSE-007` | [backend/\_\_tests\_\_/booking.test.ts:948](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/__tests__/booking.test.ts#L948) | A condition decides whether mongoose#model runs |
| 84 | `MONGOOSE-007` | [backend/\_\_tests\_\_/database.test.ts:105](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/__tests__/database.test.ts#L105) | Unresolved argument of mongoose#model |
| 85 | `MONGOOSE-007` | [backend/\_\_tests\_\_/globalSetup.ts:14](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/__tests__/globalSetup.ts#L14) | A condition decides whether mongoose#model runs |
| 86 | `MONGOOSE-007` | [backend/\_\_tests\_\_/miscellaneous.test.ts:48](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/__tests__/miscellaneous.test.ts#L48) | A condition decides whether mongoose#model runs |
| 87 | `MONGOOSE-007` | [backend/\_\_tests\_\_/property.test.ts:495](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/__tests__/property.test.ts#L495) | Unresolved argument of mongoose#model |
| 88 | `MONGOOSE-007` | [backend/\_\_tests\_\_/property.test.ts:523](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/__tests__/property.test.ts#L523) | Unresolved argument of mongoose#model |
| 89 | `MONGOOSE-007` | [backend/\_\_tests\_\_/seedDev.test.ts:249](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/__tests__/seedDev.test.ts#L249) | A condition decides whether mongoose#model runs |
| 90 | `MONGOOSE-007` | [backend/\_\_tests\_\_/user.test.ts:2371](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/__tests__/user.test.ts#L2371) | Unresolved argument of mongoose#model |
| 91 | `MONGOOSE-007` | [backend/\_\_tests\_\_/user.test.ts:2380](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/__tests__/user.test.ts#L2380) | Unresolved argument of mongoose#model |
| 92 | `MONGOOSE-007` | [backend/src/controllers/agencyController.ts:161](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/agencyController.ts#L161) | A condition decides whether mongoose#model runs |
| 93 | `MONGOOSE-007` | [backend/src/controllers/agencyController.ts:169](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/agencyController.ts#L169) | A condition decides whether mongoose#model runs |
| 94 | `MONGOOSE-007` | [backend/src/controllers/agencyController.ts:170](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/agencyController.ts#L170) | A condition decides whether mongoose#model runs |
| 95 | `MONGOOSE-007` | [backend/src/controllers/agencyController.ts:171](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/agencyController.ts#L171) | A condition decides whether mongoose#model runs |
| 96 | `MONGOOSE-007` | [backend/src/controllers/agencyController.ts:173](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/agencyController.ts#L173) | A condition decides whether mongoose#model runs |
| 97 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:109](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L109) | A condition decides whether mongoose#model runs |
| 98 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:340](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L340) | A condition decides whether mongoose#model runs |
| 99 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:369](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L369) | A condition decides whether mongoose#model runs |
| 100 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:381](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L381) | A condition decides whether mongoose#model runs |
| 101 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:451](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L451) | A condition decides whether mongoose#model runs |
| 102 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:562](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L562) | A condition decides whether mongoose#model runs |
| 103 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:627](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L627) | A condition decides whether mongoose#model runs |
| 104 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:638](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L638) | A condition decides whether mongoose#model runs |
| 105 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:791](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L791) | A condition decides whether mongoose#model runs |
| 106 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:804](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L804) | A condition decides whether mongoose#model runs |
| 107 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:982](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L982) | A condition decides whether mongoose#model runs |
| 108 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:1008](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L1008) | A condition decides whether mongoose#model runs |
| 109 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:1378](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L1378) | A condition decides whether mongoose#model runs |
| 110 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:1395](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L1395) | A condition decides whether mongoose#model runs |
| 111 | `MONGOOSE-007` | [backend/src/controllers/bookingController.ts:1405](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/bookingController.ts#L1405) | A condition decides whether mongoose#model runs |
| 112 | `MONGOOSE-007` | [backend/src/controllers/countryController.ts:426](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/countryController.ts#L426) | A condition decides whether mongoose#model runs |
| 113 | `MONGOOSE-007` | [backend/src/controllers/locationController.ts:549](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/locationController.ts#L549) | A condition decides whether mongoose#model runs |
| 114 | `MONGOOSE-007` | [backend/src/controllers/paypalController.ts:176](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/paypalController.ts#L176) | A condition decides whether mongoose#model runs |
| 115 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:32](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L32) | A condition decides whether mongoose#model runs |
| 116 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:101](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L101) | A condition decides whether mongoose#model runs |
| 117 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:111](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L111) | A condition decides whether mongoose#model runs |
| 118 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:121](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L121) | A condition decides whether mongoose#model runs |
| 119 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:129](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L129) | A condition decides whether mongoose#model runs |
| 120 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:139](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L139) | A condition decides whether mongoose#model runs |
| 121 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:149](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L149) | A condition decides whether mongoose#model runs |
| 122 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:168](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L168) | A condition decides whether mongoose#model runs |
| 123 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:178](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L178) | A condition decides whether mongoose#model runs |
| 124 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:186](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L186) | A condition decides whether mongoose#model runs |
| 125 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:196](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L196) | A condition decides whether mongoose#model runs |
| 126 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:206](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L206) | A condition decides whether mongoose#model runs |
| 127 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:250](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L250) | A condition decides whether mongoose#model runs |
| 128 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:464](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L464) | A condition decides whether mongoose#model runs |
| 129 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:472](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L472) | A condition decides whether mongoose#model runs |
| 130 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:490](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L490) | A condition decides whether mongoose#model runs |
| 131 | `MONGOOSE-007` | [backend/src/controllers/propertyController.ts:593](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/propertyController.ts#L593) | A condition decides whether mongoose#model runs |
| 132 | `MONGOOSE-007` | [backend/src/controllers/stripeController.ts:203](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/stripeController.ts#L203) | A condition decides whether mongoose#model runs |
| 133 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:392](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L392) | A condition decides whether mongoose#model runs |
| 134 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:552](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L552) | A condition decides whether mongoose#model runs |
| 135 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:566](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L566) | A condition decides whether mongoose#model runs |
| 136 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:842](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L842) | A condition decides whether mongoose#model runs |
| 137 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:882](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L882) | A condition decides whether mongoose#model runs |
| 138 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:928](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L928) | A condition decides whether mongoose#model runs |
| 139 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:1228](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L1228) | A condition decides whether mongoose#model runs |
| 140 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:1509](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L1509) | A condition decides whether mongoose#model runs |
| 141 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:1856](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L1856) | A condition decides whether mongoose#model runs |
| 142 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:1866](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L1866) | A condition decides whether mongoose#model runs |
| 143 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:1868](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L1868) | A condition decides whether mongoose#model runs |
| 144 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:1888](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L1888) | A condition decides whether mongoose#model runs |
| 145 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:1891](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L1891) | A condition decides whether mongoose#model runs |
| 146 | `MONGOOSE-007` | [backend/src/controllers/userController.ts:1892](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/userController.ts#L1892) | A condition decides whether mongoose#model runs |
| 147 | `MONGOOSE-007` | [backend/src/middlewares/authJwt.ts:93](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/middlewares/authJwt.ts#L93) | A condition decides whether mongoose#model runs |
| 148 | `MONGOOSE-007` | [backend/src/setup/cleanDev.ts:81](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/setup/cleanDev.ts#L81) | A condition decides whether mongoose#model runs |
| 149 | `MONGOOSE-007` | [backend/src/setup/cleanDev.ts:88](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/setup/cleanDev.ts#L88) | A condition decides whether mongoose#model runs |
| 150 | `MONGOOSE-007` | [backend/src/setup/cleanDev.ts:99](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/setup/cleanDev.ts#L99) | A condition decides whether mongoose#model runs |
| 151 | `MONGOOSE-007` | [backend/src/setup/cleanDev.ts:122](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/setup/cleanDev.ts#L122) | A condition decides whether mongoose#model runs |
| 152 | `MONGOOSE-007` | [backend/src/setup/reset.ts:22](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/setup/reset.ts#L22) | A condition decides whether mongoose#model runs |
| 153 | `MONGOOSE-007` | [backend/src/setup/reset.ts:23](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/setup/reset.ts#L23) | A condition decides whether mongoose#model runs |
| 154 | `MONGOOSE-007` | [backend/src/utils/databaseLangHelper.ts:60](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/databaseLangHelper.ts#L60) | A condition decides whether mongoose#model runs |
| 155 | `MONGOOSE-007` | [backend/src/utils/databaseLangHelper.ts:92](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/databaseLangHelper.ts#L92) | A condition decides whether mongoose#model runs |
| 156 | `MONGOOSE-007` | [backend/src/utils/databaseLangHelper.ts:103](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/databaseLangHelper.ts#L103) | A condition decides whether mongoose#model runs |
| 157 | `MONGOOSE-011` | [backend/src/controllers/notificationController.ts:164](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/notificationController.ts#L164) | A condition decides whether mongoose#model runs |
| 158 | `MONGOOSE-011` | [backend/src/controllers/notificationController.ts:222](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/controllers/notificationController.ts#L222) | A condition decides whether mongoose#model runs |
| 159 | `MONGOOSE-012` | [backend/src/utils/databaseHelper.ts:53](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/databaseHelper.ts#L53) | Unresolved argument of mongoose#default.connect |
| 160 | `NODEMAILER-003` | [backend/src/utils/mailHelper.ts:63](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/mailHelper.ts#L63) | Cannot verify nodemailer#createTransport SES.ses |
| 161 | `NODEMAILER-004` | [backend/src/utils/mailHelper.ts:63](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/mailHelper.ts#L63) | Cannot verify nodemailer#createTransport SES.sesClient |
| 162 | `NODEMAILER-007` | [backend/src/utils/mailHelper.ts:63](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/mailHelper.ts#L63) | Cannot verify nodemailer#createTransport pool |
| 163 | `NODEMAILER-008` | [backend/src/utils/mailHelper.ts:63](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/mailHelper.ts#L63) | Cannot verify nodemailer#createTransport sendmail, streamTransport, jsonTransport, SES |
| 164 | `NODEMAILER-009` | [backend/src/utils/mailHelper.ts:63](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/mailHelper.ts#L63) | Cannot verify nodemailer#createTransport secure |
| 165 | `NODEMAILER-010` | [backend/src/utils/mailHelper.ts:63](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/utils/mailHelper.ts#L63) | Cannot verify nodemailer#createTransport tls |
| 166 | `REACT-020` | [frontend/src/components/Slick.tsx:97](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/src/components/Slick.tsx#L97) | Unresolved argument of react#default.Children.map |
| 167 | `SENTRY-NODE-007` | [backend/src/monitoring/instrument.ts:10](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/monitoring/instrument.ts#L10) | A condition decides whether @sentry/node#init runs |
| 168 | `STRIPE-002` | [backend/src/payment/stripe.ts:4](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/backend/src/payment/stripe.ts#L4) | Unresolved argument of stripe#default |
| 169 | `VITE-007` | [admin/vite.config.ts:9](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/admin/vite.config.ts#L9) | Unresolved argument of vite#loadEnv |
| 170 | `VITE-007` | [frontend/vite.config.ts:9](https://github.com/aelassas/movinin/blob/596f895d14cc66523271a47f1ae342b160e47ac1/frontend/vite.config.ts#L9) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.1 | 0 | 2,259 | 0 | 0 |
| `mongoose` | 9.11.4 | 2 | 1,001 | 79 | 0 |
| `react` | 19.3.0, 19.3.1 | 0 | 895 | 1 | 0 |
| `axios` | 1.21.0 | 0 | 201 | 0 | 17 |
| `date-fns` | 4.4.0 | 0 | 9 | 63 | 0 |
| `express` | 5.3.0 | 0 | 25 | 11 | 4 |
| `multer` | 2.5.0 | 0 | 40 | 0 | 0 |
| `nodemailer` | 10.3.1 | 0 | 15 | 6 | 9 |
| `@vitejs/plugin-react` | 6.2.1 | 0 | 10 | 0 | 2 |
| `ioredis` | 6.0.0 | 0 | 2 | 5 | 1 |
| `stripe` | 23.1.0 | 0 | 5 | 1 | 2 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 7 |
| `jose` | 6.2.15 | 0 | 4 | 1 | 1 |
| `vite` | 8.3.5 | 0 | 2 | 2 | 0 |
| `@sentry/node` | 11.10.0 | 1 | 0 | 1 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.3.0, 19.3.1 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| **Total** | | **3** | **4,473** | **170** | **43** |

<details>
<summary>Results by rule (96 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 11 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 165 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 8 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 5 | 0 | 3 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 8 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`COOKIE-PARSER-004`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/index.js#L129-L151) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 3 | 49 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 6 | 5 | 0 |
| [`DATEFNS-012`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/eachDayOfInterval/index.ts#L60-L89) | 0 | 0 | 1 | 0 |
| [`DATEFNS-013`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/intervalToDuration/index.ts#L37-L42) | 0 | 0 | 8 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 21 | 11 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`HELMET-018`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L13-L22) | 0 | 0 | 0 | 1 |
| [`HELMET-019`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L27-L31) | 0 | 0 | 0 | 1 |
| [`HELMET-020`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/strict-transport-security/index.ts#L32-L36) | 0 | 0 | 0 | 1 |
| [`HELMET-021`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/referrer-policy/index.ts#L17-L45) | 0 | 0 | 0 | 1 |
| [`HELMET-022`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/cross-origin-embedder-policy/index.ts#L7-L22) | 0 | 0 | 0 | 1 |
| [`HELMET-023`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/cross-origin-opener-policy/index.ts#L11-L27) | 0 | 0 | 0 | 1 |
| [`HELMET-024`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/middlewares/cross-origin-resource-policy/index.ts#L7-L18) | 0 | 0 | 0 | 1 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 1 | 0 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 1 | 0 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 2 | 0 | 0 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 1 | 0 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 1 | 0 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 1 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 2 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 1 | 0 | 0 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 40 | 2 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 410 | 74 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 533 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 2 | 12 | 0 | 0 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 5 | 2 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 1 | 0 |
| [`MULTER-002`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L236-L246) | 0 | 5 | 0 | 0 |
| [`MULTER-003`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L101-L105) | 0 | 5 | 0 | 0 |
| [`MULTER-004`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 5 | 0 | 0 |
| [`MULTER-005`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 5 | 0 | 0 |
| [`MULTER-006`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 5 | 0 | 0 |
| [`MULTER-007`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/lib/validate-limits.js#L3-L12) | 0 | 5 | 0 | 0 |
| [`MULTER-008`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L91-L93) | 0 | 5 | 0 | 0 |
| [`MULTER-009`](https://github.com/expressjs/multer/blob/2c380d06cdaacc68bbef8b36244493a3d33d6b88/index.js#L99-L99) | 0 | 5 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 4 | 0 | 0 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 1 | 3 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 1 | 3 |
| [`NODEMAILER-006`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L264-L268) | 0 | 2 | 0 | 0 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 3 | 1 | 0 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 1 | 3 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 3 | 1 | 0 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 3 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 28 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 13 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 61 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 280 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 41 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 460 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-009`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/server-utils/src/integrations/express/error-handler.ts#L75-L79) | 1 | 0 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 0 | 1 |
| [`STRIPE-019`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 3 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 538 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 1,183 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 538 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 2 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 2 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No rule pack.** 152 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/cli`, `@babel/core`, `@babel/plugin-transform-modules-commonjs`, `@babel/plugin-transform-runtime`, `@babel/preset-env`, `@babel/preset-typescript`, `@babel/runtime`, `@emotion/react`, `@emotion/styled`, `@expo/vector-icons`, `@jest/globals`, `@mui/icons-material`, `@mui/material`, `@mui/x-data-grid`, `@mui/x-date-pickers`, `@paypal/react-paypal-js`, `@react-native-async-storage/async-storage`, `@react-native-community/datetimepicker`, `@react-native-google-signin/google-signin`, `@rolldown/plugin-babel`, `@stripe/react-stripe-js`, `@stripe/stripe-js`, `@stripe/stripe-react-native`, `@types/babel__core`, `@types/base-64`, `@types/bcrypt`, `@types/compression`, `@types/cookie-parser`, `@types/cors`, `@types/draft-js`, `@types/draftjs-to-html`, `@types/express`, `@types/html-to-draftjs`, `@types/jest`, `@types/leaflet`, `@types/leaflet-boundary-canvas`, `@types/lodash.debounce`, `@types/mime`, `@types/multer`, `@types/node`, `@types/nodemailer`, `@types/nprogress`, `@types/prop-types`, `@types/react`, `@types/react-dom`, `@types/react-draft-wysiwyg`, `@types/react-google-recaptcha`, `@types/react-native-dotenv`, `@types/react-native-google-signin`, `@types/react-native-vector-icons`, `@types/react-slick`, `@types/supertest`, `@types/validator`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `axios-retry`, `babel-jest`, `babel-plugin-add-import-extension`, `babel-plugin-module-resolver`, `babel-plugin-react-compiler`, `babel-preset-expo`, `base-64`, `bcrypt`, `chalk`, `compression`, `cross-env`, `dotenv`, `draft-js`, `draftjs-to-html`, `easy-currencies`, `escape-string-regexp`, `eslint`, `eslint-plugin-import`, `eslint-plugin-jest`, `eslint-plugin-react`, `eslint-plugin-react-compiler`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `expo`, `expo-apple-authentication`, `expo-asset`, `expo-constants`, `expo-device`, `expo-font`, `expo-image-picker`, `expo-linking`, `expo-localization`, `expo-location`, `expo-notifications`, `expo-router`, `expo-server-sdk`, `expo-splash-screen`, `expo-status-bar`, `expo-updates`, `github-fork-ribbon-css`, `globals`, `google-auth-library`, `history`, `html-to-draftjs`, `husky`, `i18n-js`, `jest`, `leaflet`, `leaflet-boundary-canvas`, `localized-strings`, `lodash.debounce`, `microbundle-crl`, `mime`, `nanoid`, `nocache`, `nodemon`, `npm-check-updates`, `nprogress`, `p-limit`, `prop-types`, `react-circle-flags`, `react-draft-wysiwyg`, `react-ga4`, `react-leaflet`, `react-native`, `react-native-animatable`, `react-native-dotenv`, `react-native-fbsdk-next`, `react-native-feather`, `react-native-gesture-handler`, `react-native-modal-datetime-picker`, `react-native-paper`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-size-matters`, `react-native-svg`, `react-native-toast-message`, `react-native-vector-icons`, `react-native-webview`, `react-native-worklets`, `react-router-dom`, `react-slick`, `react-toastify`, `rimraf`, `rrule`, `slick-carousel`, `stylelint`, `stylelint-config-standard`, `terser`, `tsc-alias`, `tsx`, `typescript`, `validator`, `vite-plugin-html`, `winston`, `zod-validation-error`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aelassas/movinin.git
cd movinin
git checkout 596f895d14cc66523271a47f1ae342b160e47ac1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
