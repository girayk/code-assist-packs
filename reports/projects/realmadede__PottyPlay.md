# realmadede/PottyPlay

The scan reported no problems. 83 of the 1,304 checks stayed open.

| | |
|---|---|
| Project | [realmadede/PottyPlay](https://github.com/realmadede/PottyPlay) |
| Commit | [`67848da`](https://github.com/realmadede/PottyPlay/tree/67848daacd552a8525d589403195b2da8485c27c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 146 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,304 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 576 | The code follows the rule |
| Open | 83 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 645 | The rule does not concern this place or the installed version |
| **Total** | **1,304** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [realmadede__PottyPlay.csv](realmadede__PottyPlay.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 68 | Another function builds it. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| A configuration value cannot be read | 1 | For example, a function builds the configuration. |
| **Total** | **83** | |

<details>
<summary>All 83 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/claim/\[token\]/page.tsx:1](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/claim/%5Btoken%5D/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-HANDLER-001` | [src/app/api/account-deletion/route.ts:15](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/account-deletion/route.ts#L15) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [src/app/api/admin/auth/login/route.ts:10](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/admin/auth/login/route.ts#L10) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [src/app/api/admin/cinemas/invite/route.ts:22](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/admin/cinemas/invite/route.ts#L22) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [src/app/api/admin/cinemas/register/route.ts:22](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/admin/cinemas/register/route.ts#L22) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [src/app/api/admin/dashboard/route.ts:5](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/admin/dashboard/route.ts#L5) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [src/app/api/admin/partners/review/route.ts:14](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/admin/partners/review/route.ts#L14) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/admin/rights/route.ts:32](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/admin/rights/route.ts#L32) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [src/app/api/admin/rights/route.ts:50](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/admin/rights/route.ts#L50) | Unresolved result flow for POST |
| 10 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/email/route.ts:12](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/email/route.ts#L12) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/forgot-password/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/forgot-password/route.ts#L4) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/login-phone/route.ts:18](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/login-phone/route.ts#L18) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/login/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/login/route.ts#L4) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/logout/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/logout/route.ts#L4) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/me/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/me/route.ts#L4) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/onboarding/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/onboarding/route.ts#L4) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/profile/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/profile/route.ts#L4) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/register/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/register/route.ts#L4) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/settings/route.ts:16](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/settings/route.ts#L16) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/settings/route.ts:53](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/settings/route.ts#L53) | Unresolved result flow for PUT |
| 21 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/settings/route.ts:88](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/settings/route.ts#L88) | Unresolved result flow for DELETE |
| 22 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/verify-email/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/verify-email/route.ts#L4) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [src/app/api/auth/customer/verify-phone/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/customer/verify-phone/route.ts#L4) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [src/app/api/auth/otp/request/route.ts:12](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/otp/request/route.ts#L12) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/auth/otp/verify/route.ts:13](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/auth/otp/verify/route.ts#L13) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [src/app/api/cinemas/complete-registration/route.ts:18](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/cinemas/complete-registration/route.ts#L18) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [src/app/api/cinemas/discovery/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/cinemas/discovery/route.ts#L4) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [src/app/api/cinemas/verify-invitation/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/cinemas/verify-invitation/route.ts#L4) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/cron/purge-deleted/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/cron/purge-deleted/route.ts#L4) | Unresolved result flow for POST |
| 30 | `NEXT-HANDLER-001` | [src/app/api/customer/bathroom/route.ts:13](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/customer/bathroom/route.ts#L13) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [src/app/api/customer/bathroom/route.ts:191](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/customer/bathroom/route.ts#L191) | Unresolved result flow for POST |
| 32 | `NEXT-HANDLER-001` | [src/app/api/customer/feedback/route.ts:23](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/customer/feedback/route.ts#L23) | Unresolved result flow for POST |
| 33 | `NEXT-HANDLER-001` | [src/app/api/customer/feedback/route.ts:56](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/customer/feedback/route.ts#L56) | Unresolved result flow for GET |
| 34 | `NEXT-HANDLER-001` | [src/app/api/customer/history/route.ts:5](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/customer/history/route.ts#L5) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:5](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/health/route.ts#L5) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [src/app/api/openapi.json/route.ts:3](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/openapi.json/route.ts#L3) | Unresolved result flow for GET |
| 37 | `NEXT-HANDLER-001` | [src/app/api/operator/assets/route.ts:25](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/assets/route.ts#L25) | Unresolved result flow for GET |
| 38 | `NEXT-HANDLER-001` | [src/app/api/operator/assets/route.ts:88](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/assets/route.ts#L88) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [src/app/api/operator/auth/forgot-password/route.ts:9](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/auth/forgot-password/route.ts#L9) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [src/app/api/operator/auth/login/route.ts:10](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/auth/login/route.ts#L10) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [src/app/api/operator/auth/logout/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/auth/logout/route.ts#L4) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [src/app/api/operator/auth/me/route.ts:4](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/auth/me/route.ts#L4) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [src/app/api/operator/auth/reset-password/route.ts:10](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/auth/reset-password/route.ts#L10) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [src/app/api/operator/dashboard/route.ts:6](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/dashboard/route.ts#L6) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [src/app/api/operator/edge/route.ts:14](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/edge/route.ts#L14) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/operator/edge/route.ts:63](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/edge/route.ts#L63) | Unresolved result flow for POST |
| 47 | `NEXT-HANDLER-001` | [src/app/api/operator/feedback/route.ts:13](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/feedback/route.ts#L13) | Unresolved result flow for GET |
| 48 | `NEXT-HANDLER-001` | [src/app/api/operator/feedback/route.ts:47](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/feedback/route.ts#L47) | Unresolved result flow for PATCH |
| 49 | `NEXT-HANDLER-001` | [src/app/api/operator/pricing/route.ts:14](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/pricing/route.ts#L14) | Unresolved result flow for GET |
| 50 | `NEXT-HANDLER-001` | [src/app/api/operator/pricing/route.ts:40](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/pricing/route.ts#L40) | Unresolved result flow for POST |
| 51 | `NEXT-HANDLER-001` | [src/app/api/operator/revoke/route.ts:12](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/revoke/route.ts#L12) | Unresolved result flow for POST |
| 52 | `NEXT-HANDLER-001` | [src/app/api/operator/screenings/route.ts:25](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/screenings/route.ts#L25) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [src/app/api/operator/screenings/route.ts:68](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/screenings/route.ts#L68) | Unresolved result flow for POST |
| 54 | `NEXT-HANDLER-001` | [src/app/api/operator/tickets/route.ts:27](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/tickets/route.ts#L27) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [src/app/api/operator/tickets/route.ts:103](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/operator/tickets/route.ts#L103) | Unresolved result flow for POST |
| 56 | `NEXT-HANDLER-001` | [src/app/api/partner/register/route.ts:22](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/partner/register/route.ts#L22) | Unresolved result flow for POST |
| 57 | `NEXT-HANDLER-001` | [src/app/api/reminders/dispatch/route.ts:8](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/reminders/dispatch/route.ts#L8) | Unresolved result flow for POST |
| 58 | `NEXT-HANDLER-001` | [src/app/api/reminders/dispatch/route.ts:201](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/reminders/dispatch/route.ts#L201) | Unresolved result for GET |
| 59 | `NEXT-HANDLER-001` | [src/app/api/reminders/route.ts:15](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/reminders/route.ts#L15) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [src/app/api/reminders/route.ts:65](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/reminders/route.ts#L65) | Unresolved result flow for POST |
| 61 | `NEXT-HANDLER-001` | [src/app/api/reminders/route.ts:144](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/reminders/route.ts#L144) | Unresolved result flow for DELETE |
| 62 | `NEXT-HANDLER-001` | [src/app/api/screenings/current/route.ts:18](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/screenings/current/route.ts#L18) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [src/app/api/sessions/activate/route.ts:19](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/sessions/activate/route.ts#L19) | Unresolved result flow for POST |
| 64 | `NEXT-HANDLER-001` | [src/app/api/sessions/complete/route.ts:10](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/sessions/complete/route.ts#L10) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [src/app/api/sessions/sync/route.ts:5](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/sessions/sync/route.ts#L5) | Unresolved result flow for GET |
| 66 | `NEXT-HANDLER-001` | [src/app/api/simulator/playback/route.ts:21](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/simulator/playback/route.ts#L21) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [src/app/api/simulator/playback/route.ts:109](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/simulator/playback/route.ts#L109) | Unresolved result flow for POST |
| 68 | `NEXT-HANDLER-001` | [src/app/api/tickets/verify/route.ts:33](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/tickets/verify/route.ts#L33) | Unresolved result flow for POST |
| 69 | `NEXT-HANDLER-001` | [src/app/api/webhooks/pos/route.ts:35](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/api/webhooks/pos/route.ts#L35) | Unresolved result flow for POST |
| 70 | `NEXT-LINK-001` | [src/app/operator/page.tsx:1393](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/operator/page.tsx#L1393) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LINK-001` | [src/components/BrandLogo.tsx:89](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/components/BrandLogo.tsx#L89) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [src/components/NavigationHeader.tsx:45](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/components/NavigationHeader.tsx#L45) | Cannot verify next/link#default href, as |
| 73 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/next.config.ts#L1) | Unresolved configuration combination |
| 74 | `NEXT-RSC-001` | [src/app/claim/\[token\]/page.tsx:1](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/app/claim/%5Btoken%5D/page.tsx#L1) | Unresolved nested view calls |
| 75 | `PRISMA-001` | [src/features/sessions/session-service.ts:415](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/features/sessions/session-service.ts#L415) | A condition decides whether @prisma/client#PrismaClient runs |
| 76 | `PRISMA-011` | [src/lib/db.ts:18](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/lib/db.ts#L18) | A condition decides whether @prisma/client#PrismaClient runs |
| 77 | `PRISMA-012` | [src/lib/db.ts:18](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/lib/db.ts#L18) | A condition decides whether @prisma/client#PrismaClient runs |
| 78 | `PRISMA-015` | [src/lib/db.ts:18](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/lib/db.ts#L18) | A condition decides whether @prisma/client#PrismaClient runs |
| 79 | `PRISMA-016` | [src/lib/db.ts:18](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/lib/db.ts#L18) | A condition decides whether @prisma/client#PrismaClient runs |
| 80 | `PRISMA-017` | [src/lib/db.ts:18](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/lib/db.ts#L18) | A condition decides whether @prisma/client#PrismaClient runs |
| 81 | `PRISMA-018` | [src/lib/db.ts:18](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/lib/db.ts#L18) | A condition decides whether @prisma/client#PrismaClient runs |
| 82 | `PRISMA-019` | [src/lib/db.ts:18](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/lib/db.ts#L18) | A condition decides whether @prisma/client#PrismaClient runs |
| 83 | `RESEND-004` | [src/features/email/resend-service.ts:16](https://github.com/realmadede/PottyPlay/blob/67848daacd552a8525d589403195b2da8485c27c/src/features/email/resend-service.ts#L16) | A condition decides whether resend#Resend runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.28 | 0 | 231 | 74 | 645 |
| `zod` | 4.6.7 | 0 | 175 | 0 | 0 |
| `react` | 19.3.1 | 0 | 144 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 15 | 8 | 0 |
| `vitest` | 5.1.0 | 0 | 11 | 0 | 0 |
| `resend` | 6.35.0 | 0 | 0 | 1 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **576** | **83** | **645** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 193 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 68 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 193 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 26 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 1 | 13 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 14 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 68 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 3 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 68 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 24 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 16 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 76 | 1 | 13 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 68 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 69 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 2 | 0 | 13 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 8 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 1 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 59 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 74 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 10 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 32 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 139 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `pg`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aparajita/capacitor-secure-storage`, `@capacitor-community/privacy-screen`, `@capacitor/android`, `@capacitor/app`, `@capacitor/barcode-scanner`, `@capacitor/cli`, `@capacitor/core`, `@capacitor/haptics`, `@capacitor/ios`, `@capacitor/local-notifications`, `@capacitor/network`, `@capacitor/preferences`, `@fontsource/plus-jakarta-sans`, `@node-rs/argon2`, `@prisma/adapter-pg`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `autoprefixer`, `clsx`, `dotenv`, `eslint`, `eslint-config-next`, `hls.js`, `lucide-react`, `postcss`, `prisma`, `puppeteer-core`, `tailwind-merge`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/realmadede/PottyPlay.git
cd PottyPlay
git checkout 67848daacd552a8525d589403195b2da8485c27c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
