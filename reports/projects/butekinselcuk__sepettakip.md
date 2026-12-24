# butekinselcuk/sepettakip

The scan reported no problems. 118 of the 1,874 checks stayed open.

| | |
|---|---|
| Project | [butekinselcuk/sepettakip](https://github.com/butekinselcuk/sepettakip) |
| Commit | [`7316eb9`](https://github.com/butekinselcuk/sepettakip/tree/7316eb98814a1b4197343c0196344ebe35427e70) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 549 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,874 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 597 | The code follows the rule |
| Open | 118 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,159 | The rule does not concern this place or the installed version |
| **Total** | **1,874** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [butekinselcuk__sepettakip.csv](butekinselcuk__sepettakip.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 106 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 12 | For example, a function builds the configuration. |
| **Total** | **118** | |

<details>
<summary>All 118 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [app/business/cancellation-requests/page.tsx:238](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/cancellation-requests/page.tsx#L238) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-006` | [scripts/debug-login.js:38](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/scripts/debug-login.js#L38) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 3 | `AXIOS-007` | [app/business/cancellation-requests/page.tsx:285](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/cancellation-requests/page.tsx#L285) | Cannot verify axios#default.patch baseUrl, withXsrfToken |
| 4 | `AXIOS-007` | [app/business/products/create/page.tsx:137](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/products/create/page.tsx#L137) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 5 | `AXIOS-007` | [app/components/business/policies/PolicyManagement.tsx:193](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/policies/PolicyManagement.tsx#L193) | Cannot verify axios#default.patch baseUrl, withXsrfToken |
| 6 | `AXIOS-007` | [components/profile/AddressForm.tsx:161](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/profile/AddressForm.tsx#L161) | Cannot verify axios#default.put baseUrl, withXsrfToken |
| 7 | `AXIOS-007` | [components/profile/AddressForm.tsx:173](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/profile/AddressForm.tsx#L173) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 8 | `AXIOS-009` | [app/business/cancellation-requests/page.tsx:238](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/cancellation-requests/page.tsx#L238) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 9 | `AXIOS-009` | [scripts/debug-login.js:38](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/scripts/debug-login.js#L38) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 10 | `AXIOS-010` | [app/business/cancellation-requests/page.tsx:285](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/cancellation-requests/page.tsx#L285) | Cannot verify axios#default.patch transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercept |
| 11 | `AXIOS-010` | [app/business/products/create/page.tsx:137](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/products/create/page.tsx#L137) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 12 | `AXIOS-010` | [app/components/business/policies/PolicyManagement.tsx:193](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/policies/PolicyManagement.tsx#L193) | Cannot verify axios#default.patch transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercept |
| 13 | `AXIOS-010` | [components/profile/AddressForm.tsx:161](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/profile/AddressForm.tsx#L161) | Cannot verify axios#default.put transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 14 | `AXIOS-010` | [components/profile/AddressForm.tsx:173](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/profile/AddressForm.tsx#L173) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 15 | `AXIOS-012` | [app/business/cancellation-requests/page.tsx:238](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/cancellation-requests/page.tsx#L238) | Cannot verify axios#default.get validateStatus |
| 16 | `AXIOS-012` | [scripts/debug-login.js:38](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/scripts/debug-login.js#L38) | Cannot verify axios#default.get validateStatus |
| 17 | `AXIOS-013` | [app/business/cancellation-requests/page.tsx:285](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/cancellation-requests/page.tsx#L285) | Cannot verify axios#default.patch validateStatus |
| 18 | `AXIOS-013` | [app/business/products/create/page.tsx:137](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/products/create/page.tsx#L137) | Cannot verify axios#default.post validateStatus |
| 19 | `AXIOS-013` | [app/components/business/policies/PolicyManagement.tsx:193](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/policies/PolicyManagement.tsx#L193) | Cannot verify axios#default.patch validateStatus |
| 20 | `AXIOS-013` | [components/profile/AddressForm.tsx:161](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/profile/AddressForm.tsx#L161) | Cannot verify axios#default.put validateStatus |
| 21 | `AXIOS-013` | [components/profile/AddressForm.tsx:173](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/profile/AddressForm.tsx#L173) | Cannot verify axios#default.post validateStatus |
| 22 | `DATEFNS-008` | [app/api/admin/reports/export/route.ts:64](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/admin/reports/export/route.ts#L64) | Unresolved argument of date-fns#format |
| 23 | `DATEFNS-008` | [app/business/analytics/page.tsx:119](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/analytics/page.tsx#L119) | Unresolved argument of date-fns#format |
| 24 | `DATEFNS-008` | [app/business/reports/export/page.tsx:210](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/reports/export/page.tsx#L210) | Unresolved argument of date-fns#format |
| 25 | `DATEFNS-008` | [app/business/reports/export/page.tsx:233](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/reports/export/page.tsx#L233) | Unresolved argument of date-fns#format |
| 26 | `DATEFNS-008` | [app/components/business/refunds/CancellationRequestList.tsx:265](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/refunds/CancellationRequestList.tsx#L265) | Unresolved argument of date-fns#format |
| 27 | `DATEFNS-008` | [app/components/business/refunds/CancellationRequestList.tsx:353](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/refunds/CancellationRequestList.tsx#L353) | Unresolved argument of date-fns#format |
| 28 | `DATEFNS-008` | [app/components/business/refunds/CancellationRequestList.tsx:357](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/refunds/CancellationRequestList.tsx#L357) | Unresolved argument of date-fns#format |
| 29 | `DATEFNS-008` | [app/components/business/refunds/CancellationRequestList.tsx:430](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/refunds/CancellationRequestList.tsx#L430) | Unresolved argument of date-fns#format |
| 30 | `DATEFNS-008` | [app/components/business/refunds/RefundRequestList.tsx:279](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/refunds/RefundRequestList.tsx#L279) | Unresolved argument of date-fns#format |
| 31 | `DATEFNS-008` | [app/components/business/refunds/RefundRequestList.tsx:369](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/refunds/RefundRequestList.tsx#L369) | Unresolved argument of date-fns#format |
| 32 | `DATEFNS-008` | [app/components/business/refunds/RefundRequestList.tsx:373](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/refunds/RefundRequestList.tsx#L373) | Unresolved argument of date-fns#format |
| 33 | `DATEFNS-008` | [app/components/customer/OrderCard.tsx:196](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/customer/OrderCard.tsx#L196) | Unresolved argument of date-fns#format |
| 34 | `DATEFNS-008` | [app/components/customer/OrderCard.tsx:203](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/customer/OrderCard.tsx#L203) | Unresolved argument of date-fns#format |
| 35 | `DATEFNS-008` | [app/components/customer/OrderCard.tsx:213](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/customer/OrderCard.tsx#L213) | Unresolved argument of date-fns#format |
| 36 | `DATEFNS-008` | [app/components/customer/OrderCard.tsx:222](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/customer/OrderCard.tsx#L222) | Unresolved argument of date-fns#format |
| 37 | `DATEFNS-008` | [app/components/ui/date-range-picker.tsx:44](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/ui/date-range-picker.tsx#L44) | Unresolved argument of date-fns#format |
| 38 | `DATEFNS-008` | [app/components/ui/date-range-picker.tsx:45](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/ui/date-range-picker.tsx#L45) | Unresolved argument of date-fns#format |
| 39 | `DATEFNS-008` | [app/components/ui/date-range-picker.tsx:48](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/ui/date-range-picker.tsx#L48) | Unresolved argument of date-fns#format |
| 40 | `DATEFNS-008` | [app/courier/deliveries/\[id\]/page.tsx:145](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/courier/deliveries/%5Bid%5D/page.tsx#L145) | Unresolved argument of date-fns#format |
| 41 | `DATEFNS-008` | [app/courier/deliveries/\[id\]/page.tsx:150](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/courier/deliveries/%5Bid%5D/page.tsx#L150) | Unresolved argument of date-fns#format |
| 42 | `DATEFNS-008` | [app/courier/deliveries/\[id\]/page.tsx:154](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/courier/deliveries/%5Bid%5D/page.tsx#L154) | Unresolved argument of date-fns#format |
| 43 | `DATEFNS-008` | [app/courier/deliveries/\[id\]/page.tsx:277](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/courier/deliveries/%5Bid%5D/page.tsx#L277) | Unresolved argument of date-fns#format |
| 44 | `DATEFNS-008` | [app/courier/deliveries/\[id\]/page.tsx:280](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/courier/deliveries/%5Bid%5D/page.tsx#L280) | Unresolved argument of date-fns#format |
| 45 | `DATEFNS-008` | [app/courier/deliveries/\[id\]/page.tsx:355](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/courier/deliveries/%5Bid%5D/page.tsx#L355) | Unresolved argument of date-fns#format |
| 46 | `DATEFNS-008` | [app/courier/deliveries/\[id\]/page.tsx:358](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/courier/deliveries/%5Bid%5D/page.tsx#L358) | Unresolved argument of date-fns#format |
| 47 | `DATEFNS-008` | [app/courier/deliveries/page.tsx:231](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/courier/deliveries/page.tsx#L231) | Unresolved argument of date-fns#format |
| 48 | `DATEFNS-008` | [app/courier/deliveries/page.tsx:236](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/courier/deliveries/page.tsx#L236) | Unresolved argument of date-fns#format |
| 49 | `DATEFNS-008` | [components/ui/date-range-picker.tsx:41](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/ui/date-range-picker.tsx#L41) | Unresolved argument of date-fns#format |
| 50 | `DATEFNS-008` | [components/ui/date-range-picker.tsx:42](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/ui/date-range-picker.tsx#L42) | Unresolved argument of date-fns#format |
| 51 | `DATEFNS-008` | [components/ui/date-range-picker.tsx:45](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/ui/date-range-picker.tsx#L45) | Unresolved argument of date-fns#format |
| 52 | `DATEFNS-008` | [lib/utils.ts:26](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/lib/utils.ts#L26) | Unresolved argument of date-fns#format |
| 53 | `DATEFNS-008` | [src/app/reports/scheduled/page.tsx:128](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/src/app/reports/scheduled/page.tsx#L128) | Unresolved argument of date-fns#format |
| 54 | `DATEFNS-008` | [src/app/reports/scheduled/page.tsx:205](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/src/app/reports/scheduled/page.tsx#L205) | Unresolved argument of date-fns#format |
| 55 | `DATEFNS-008` | [src/components/notifications/NotificationHistory.tsx:205](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/src/components/notifications/NotificationHistory.tsx#L205) | Unresolved argument of date-fns#format |
| 56 | `DATEFNS-008` | [src/components/ui/date-picker.tsx:33](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/src/components/ui/date-picker.tsx#L33) | Unresolved argument of date-fns#format |
| 57 | `DATEFNS-009` | [app/business/cancellation-requests/page.tsx:327](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/cancellation-requests/page.tsx#L327) | Unresolved argument of date-fns#parseISO |
| 58 | `DATEFNS-009` | [app/business/cancellation-requests/page.tsx:332](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/cancellation-requests/page.tsx#L332) | Unresolved argument of date-fns#parseISO |
| 59 | `DATEFNS-009` | [app/business/refund-requests/page.tsx:202](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/refund-requests/page.tsx#L202) | Unresolved argument of date-fns#parseISO |
| 60 | `DATEFNS-009` | [app/business/refund-requests/page.tsx:207](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/business/refund-requests/page.tsx#L207) | Unresolved argument of date-fns#parseISO |
| 61 | `DATEFNS-009` | [app/components/customer/OrderHistoryList.tsx:149](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/customer/OrderHistoryList.tsx#L149) | Unresolved argument of date-fns#parseISO |
| 62 | `DATEFNS-009` | [app/components/customer/OrderHistoryList.tsx:159](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/customer/OrderHistoryList.tsx#L159) | Unresolved argument of date-fns#parseISO |
| 63 | `DATEFNS-009` | [lib/utils.ts:25](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/lib/utils.ts#L25) | Unresolved argument of date-fns#parseISO |
| 64 | `DATEFNS-010` | [app/api/admin/reports/scheduled/route.ts:390](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/admin/reports/scheduled/route.ts#L390) | Unresolved argument of date-fns#addDays |
| 65 | `DATEFNS-010` | [app/api/admin/reports/scheduled/route.ts:410](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/admin/reports/scheduled/route.ts#L410) | Unresolved argument of date-fns#addDays |
| 66 | `DATEFNS-010` | [lib/subscription/cron.ts:160](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/lib/subscription/cron.ts#L160) | Unresolved argument of date-fns#addDays |
| 67 | `DATEFNS-015` | [app/components/business/policies/PolicyManagement.tsx:384](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/business/policies/PolicyManagement.tsx#L384) | Unresolved argument of date-fns#formatDistanceToNow |
| 68 | `JWT-002` | [app/api/auth/route.ts:60](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/auth/route.ts#L60) | Unresolved argument of jsonwebtoken#sign |
| 69 | `JWT-002` | [app/api/auth/test-login/route.ts:108](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/auth/test-login/route.ts#L108) | Unresolved argument of jsonwebtoken#default.sign |
| 70 | `JWT-002` | [app/api/test-token/route.ts:23](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/test-token/route.ts#L23) | Unresolved argument of jsonwebtoken#default.sign |
| 71 | `JWT-003` | [app/api/business/menu/route.ts:10](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/business/menu/route.ts#L10) | Unresolved argument of jsonwebtoken#default.verify |
| 72 | `JWT-003` | [app/api/customer/orders/\[id\]/cancel/route.ts:9](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/customer/orders/%5Bid%5D/cancel/route.ts#L9) | Unresolved argument of jsonwebtoken#default.verify |
| 73 | `JWT-003` | [app/api/customer/orders/\[id\]/rate/route.ts:9](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/customer/orders/%5Bid%5D/rate/route.ts#L9) | Unresolved argument of jsonwebtoken#default.verify |
| 74 | `JWT-003` | [app/api/customer/orders/\[id\]/route.ts:9](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/customer/orders/%5Bid%5D/route.ts#L9) | Unresolved argument of jsonwebtoken#default.verify |
| 75 | `JWT-004` | [app/api/business/menu/route.ts:10](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/business/menu/route.ts#L10) | Unresolved argument of jsonwebtoken#default.verify |
| 76 | `JWT-004` | [app/api/customer/orders/\[id\]/cancel/route.ts:9](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/customer/orders/%5Bid%5D/cancel/route.ts#L9) | Unresolved argument of jsonwebtoken#default.verify |
| 77 | `JWT-004` | [app/api/customer/orders/\[id\]/rate/route.ts:9](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/customer/orders/%5Bid%5D/rate/route.ts#L9) | Unresolved argument of jsonwebtoken#default.verify |
| 78 | `JWT-004` | [app/api/customer/orders/\[id\]/route.ts:9](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/customer/orders/%5Bid%5D/route.ts#L9) | Unresolved argument of jsonwebtoken#default.verify |
| 79 | `JWT-009` | [app/api/business/menu/route.ts:10](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/business/menu/route.ts#L10) | Cannot verify jsonwebtoken#default.verify algorithms |
| 80 | `JWT-010` | [app/api/business/menu/route.ts:10](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/business/menu/route.ts#L10) | Cannot verify jsonwebtoken#default.verify nonce |
| 81 | `JWT-013` | [app/api/business/menu/route.ts:10](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/business/menu/route.ts#L10) | Cannot verify jsonwebtoken#default.verify clockTimestamp |
| 82 | `JWT-014` | [app/api/business/menu/route.ts:10](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/business/menu/route.ts#L10) | Cannot verify jsonwebtoken#default.verify allowInvalidAsymmetricKeyTypes |
| 83 | `JWT-016` | [app/api/business/menu/route.ts:10](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/business/menu/route.ts#L10) | Cannot verify jsonwebtoken#default.verify algorithms |
| 84 | `JWT-017` | [app/api/business/menu/route.ts:10](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/business/menu/route.ts#L10) | Cannot verify jsonwebtoken#default.verify ignoreExpiration, ignoreNotBefore |
| 85 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 86 | `NEXT-CONFIG-001` | [next.config.mjs:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 87 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.js#L1) | Unresolved configuration field distDir |
| 88 | `NEXT-CONFIG-002` | [next.config.mjs:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.mjs#L1) | Unresolved configuration field distDir |
| 89 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.js#L1) | Unresolved configuration field basePath |
| 90 | `NEXT-CONFIG-003` | [next.config.mjs:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.mjs#L1) | Unresolved configuration field basePath |
| 91 | `NEXT-IMAGE-001` | [app/components/customer/OrderCard.tsx:161](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/customer/OrderCard.tsx#L161) | Cannot verify next/image#default width, height |
| 92 | `NEXT-IMAGE-001` | [app/components/customer/RefundRequestForm.tsx:280](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/customer/RefundRequestForm.tsx#L280) | Cannot verify next/image#default width, height |
| 93 | `NEXT-IMAGE-001` | [app/customer/orders/\[id\]/page.tsx:417](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/customer/orders/%5Bid%5D/page.tsx#L417) | Cannot verify next/image#default width, height |
| 94 | `NEXT-IMAGE-001` | [app/customer/orders/rate/page.tsx:244](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/customer/orders/rate/page.tsx#L244) | Cannot verify next/image#default width, height |
| 95 | `NEXT-IMAGE-001` | [components/settings/MediaUploadForm.tsx:192](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/settings/MediaUploadForm.tsx#L192) | Cannot verify next/image#default width, height |
| 96 | `NEXT-LINK-001` | [app/admin/components/AdminLayout.tsx:152](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/admin/components/AdminLayout.tsx#L152) | Cannot verify next/link#default href, as |
| 97 | `NEXT-LINK-001` | [app/admin/components/AdminLayout.tsx:179](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/admin/components/AdminLayout.tsx#L179) | Cannot verify next/link#default href, as |
| 98 | `NEXT-LINK-001` | [app/admin/components/AdminLayout.tsx:224](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/admin/components/AdminLayout.tsx#L224) | Cannot verify next/link#default href, as |
| 99 | `NEXT-LINK-001` | [app/admin/components/AdminLayout.tsx:250](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/admin/components/AdminLayout.tsx#L250) | Cannot verify next/link#default href, as |
| 100 | `NEXT-LINK-001` | [app/components/layouts/BusinessLayout.tsx:102](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/layouts/BusinessLayout.tsx#L102) | Cannot verify next/link#default href, as |
| 101 | `NEXT-LINK-001` | [app/components/layouts/BusinessLayout.tsx:161](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/components/layouts/BusinessLayout.tsx#L161) | Cannot verify next/link#default href, as |
| 102 | `NEXT-LINK-001` | [components/admin/AdminPageHeader.tsx:27](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/admin/AdminPageHeader.tsx#L27) | Cannot verify next/link#default href, as |
| 103 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.js#L1) | Unresolved configuration combination |
| 104 | `NEXT-LOCALE-001` | [next.config.mjs:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.mjs#L1) | Unresolved configuration combination |
| 105 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.js#L1) | Unresolved configuration field target |
| 106 | `NEXT-TARGET-001` | [next.config.mjs:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.mjs#L1) | Unresolved configuration field target |
| 107 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 108 | `NEXT-WORKSPACE-001` | [next.config.mjs:1](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 109 | `NEXTAUTH-002` | [app/api/auth/\[...nextauth\]/route.ts:32](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/auth/%5B...nextauth%5D/route.ts#L32) | Cannot verify next-auth/next#default providers |
| 110 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 111 | `NEXTAUTH-003` | [app/api/business/cancellation-requests/\[id\]/route.ts:20](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/business/cancellation-requests/%5Bid%5D/route.ts#L20) | Cannot verify next-auth/jwt#getToken req |
| 112 | `NEXTAUTH-003` | [app/api/business/cancellation-requests/route.ts:8](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/app/api/business/cancellation-requests/route.ts#L8) | Cannot verify next-auth/jwt#getToken req |
| 113 | `NEXTAUTH-003` | [src/middleware.ts:25](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/src/middleware.ts#L25) | Cannot verify next-auth/jwt#getToken req |
| 114 | `PLAYWRIGHT-003` | [test-all-pages.js:194](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/test-all-pages.js#L194) | Cannot verify playwright#chromium.launch.newContext.newPage visibility |
| 115 | `PLAYWRIGHT-004` | [test-all-pages.js:194](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/test-all-pages.js#L194) | Cannot verify playwright#chromium.launch.newContext.newPage state |
| 116 | `PLAYWRIGHT-005` | [test-all-pages.js:188](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/test-all-pages.js#L188) | Cannot verify playwright#chromium.launch.newContext.newPage waitUntil |
| 117 | `RHF-001` | [components/ui/form.tsx:38](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller render |
| 118 | `RHF-010` | [components/ui/form.tsx:38](https://github.com/butekinselcuk/sepettakip/blob/7316eb98814a1b4197343c0196344ebe35427e70/components/ui/form.tsx#L38) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.9.0 | 0 | 384 | 21 | 153 |
| `react` | 18.2.0 | 0 | 0 | 0 | 400 |
| `zod` | 3.24.4 | 0 | 0 | 0 | 328 |
| `@prisma/client` | 6.7.0 | 0 | 0 | 0 | 157 |
| `next` | 15.3.1 | 0 | 93 | 24 | 9 |
| `date-fns` | 4.1.0 | 0 | 35 | 46 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 20 | 17 | 19 |
| `next-auth` | 4.24.11 | 0 | 50 | 5 | 0 |
| `nodemailer` | 6.10.1 | 0 | 0 | 0 | 43 |
| `redis` | 5.0.1 | 0 | 0 | 0 | 34 |
| `playwright` | 1.52.0 | 0 | 10 | 3 | 5 |
| `ioredis` | 5.6.1 | 0 | 0 | 0 | 8 |
| `react-hook-form` | 7.56.2 | 0 | 5 | 2 | 0 |
| `jose` | 5.10.0 | 0 | 0 | 0 | 3 |
| `@tanstack/react-query` | 5.75.4 | 0 | 0 | 0 | 0 |
| `pg` | 8.15.6 | 0 | 0 | 0 | 0 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.3.0 | 0 | 0 | 0 | 0 |
| `zustand` | 5.0.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **597** | **118** | **1,159** |

<details>
<summary>Results by rule (102 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 138 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 3 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 68 | 2 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 63 | 5 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 61 | 2 | 7 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 49 | 5 | 14 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 68 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 5 | 63 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 30 | 35 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 7 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 4 | 3 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 1 | 0 |
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-012`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/utils/Commander.ts#L134-L142) | 0 | 0 | 0 | 2 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 0 | 1 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 0 | 0 | 1 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 0 | 0 | 1 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 3 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 3 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 4 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 4 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 3 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 2 | 0 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 3 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 3 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 2 | 0 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 2 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 3 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 3 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 2 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 3 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 3 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 2 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 2 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 5 | 6 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 93 | 7 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 2 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 2 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 2 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 2 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 3 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 3 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 47 | 0 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 5 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 5 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 5 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 4 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 5 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 5 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 5 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 5 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 4 |
| [`PLAYWRIGHT-003`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L839-L840) | 0 | 0 | 1 | 0 |
| [`PLAYWRIGHT-004`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/server/frames.ts#L843-L845) | 0 | 0 | 1 | 0 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 0 | 1 | 5 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 6 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 3 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 22 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 22 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 22 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 22 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 22 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 22 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 22 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 3 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 91 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 142 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 3 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 160 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 0 | 0 | 1 |
| [`REDIS-002`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/docs/v5-to-v6.md#L66-L80) | 0 | 0 | 0 | 3 |
| [`REDIS-003`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-006`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-007`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-008`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L829-L843) | 0 | 0 | 0 | 3 |
| [`REDIS-010`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/client/lib/client/index.ts#L1765-L1800) | 0 | 0 | 0 | 19 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 5 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 51 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 30 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 16 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 226 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.7.0 (rules cover 7.x), `ioredis` 5.6.1 (rules cover 6.x), `jose` 5.10.0 (rules cover 6.x), `nodemailer` 6.10.1 (rules cover 10.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `redis` 5.0.1 (rules cover 6.x), `tailwindcss` 3.3.0 (rules cover 4.x), `zod` 3.24.4 (rules cover 4.x).
- **No matching code.** The rules for `@tanstack/react-query`, `pg`, `zustand` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 10 bundled or binary files were left out.
- **No rule pack.** 87 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/prisma-adapter`, `@eslint/eslintrc`, `@headlessui/react`, `@headlessui/tailwindcss`, `@hookform/resolvers`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@react-pdf/renderer`, `@shadcn/ui`, `@tailwindcss/postcss`, `@tremor/react`, `@types/bcrypt`, `@types/bcryptjs`, `@types/bull`, `@types/jest`, `@types/jsonwebtoken`, `@types/leaflet`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-datepicker`, `@types/react-dom`, `@types/twilio`, `@types/uuid`, `@types/winston`, `@types/ws`, `autoprefixer`, `bcrypt`, `bcryptjs`, `bull`, `chart.js`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-react-hooks`, `eslint-plugin-unused-imports`, `exceljs`, `firebase-admin`, `husky`, `ignore-loader`, `jest`, `leaflet`, `lint-staged`, `lucide-react`, `node-cache`, `node-fetch`, `null-loader`, `pdfkit`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `puppeteer`, `react-chartjs-2`, `react-datepicker`, `react-day-picker`, `react-hot-toast`, `react-leaflet`, `recharts`, `tailwind-merge`, `tailwindcss-animate`, `tremor`, `ts-jest`, `ts-node`, `twilio`, `typescript`, `uuid`, `winston`, `ws`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/butekinselcuk/sepettakip.git
cd sepettakip
git checkout 7316eb98814a1b4197343c0196344ebe35427e70
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
