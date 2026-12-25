# Satoshi-Engineering/tipcards

The scan reported no problems. 97 of the 1,054 checks stayed open.

| | |
|---|---|
| Project | [Satoshi-Engineering/tipcards](https://github.com/Satoshi-Engineering/tipcards) |
| Commit | [`ea4d1f8`](https://github.com/Satoshi-Engineering/tipcards/tree/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 551 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,054 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 857 | The code follows the rule |
| Open | 97 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 100 | The rule does not concern this place or the installed version |
| **Total** | **1,054** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Satoshi-Engineering__tipcards.csv](Satoshi-Engineering__tipcards.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 84 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| **Total** | **97** | |

<details>
<summary>All 97 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [backend/src/services/jwt.ts:25](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/jwt.ts#L25) | Cannot verify axios#default baseUrl, withXsrfToken |
| 2 | `AXIOS-006` | [backend/src/services/lnbitsHelpers.ts:145](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L145) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 3 | `AXIOS-006` | [backend/src/services/lnbitsHelpers.ts:202](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L202) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 4 | `AXIOS-006` | [backend/src/services/lnbitsHelpers.ts:294](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L294) | A condition decides whether axios#default.delete runs |
| 5 | `AXIOS-006` | [backend/src/services/lnbitsHelpers.ts:712](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L712) | Cannot verify axios#default.delete baseUrl, withXsrfToken |
| 6 | `AXIOS-006` | [backend/src/services/lnbitsHelpers.ts:744](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L744) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 7 | `AXIOS-006` | [backend/tests/integration/lib/frontend/FrontendWithAuth.ts:81](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/frontend/FrontendWithAuth.ts#L81) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 8 | `AXIOS-006` | [backend/tests/integration/lib/frontend/FrontendWithAuth.ts:85](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/frontend/FrontendWithAuth.ts#L85) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 9 | `AXIOS-006` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:22](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L22) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 10 | `AXIOS-006` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:71](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L71) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 11 | `AXIOS-007` | [backend/src/services/lnbitsHelpers.ts:269](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L269) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 12 | `AXIOS-007` | [backend/src/services/lnbitsHelpers.ts:517](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L517) | A condition decides whether axios#default.post runs |
| 13 | `AXIOS-007` | [backend/src/services/lnbitsHelpers.ts:695](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L695) | Cannot verify axios#default.put baseUrl, withXsrfToken |
| 14 | `AXIOS-007` | [backend/src/services/lnbitsHelpers.ts:719](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L719) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 15 | `AXIOS-007` | [backend/tests/integration/lib/frontend/FrontendWithAuth.ts:89](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/frontend/FrontendWithAuth.ts#L89) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 16 | `AXIOS-007` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:34](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L34) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 17 | `AXIOS-007` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:53](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L53) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 18 | `AXIOS-007` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:142](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L142) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 19 | `AXIOS-008` | [backend/src/services/jwt.ts:25](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/jwt.ts#L25) | Cannot verify axios#default transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptorReqR |
| 20 | `AXIOS-009` | [backend/src/services/lnbitsHelpers.ts:145](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L145) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 21 | `AXIOS-009` | [backend/src/services/lnbitsHelpers.ts:202](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L202) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 22 | `AXIOS-009` | [backend/src/services/lnbitsHelpers.ts:294](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L294) | A condition decides whether axios#default.delete runs |
| 23 | `AXIOS-009` | [backend/src/services/lnbitsHelpers.ts:712](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L712) | Cannot verify axios#default.delete transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercep |
| 24 | `AXIOS-009` | [backend/src/services/lnbitsHelpers.ts:744](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L744) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 25 | `AXIOS-009` | [backend/tests/integration/lib/frontend/FrontendWithAuth.ts:81](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/frontend/FrontendWithAuth.ts#L81) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 26 | `AXIOS-009` | [backend/tests/integration/lib/frontend/FrontendWithAuth.ts:85](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/frontend/FrontendWithAuth.ts#L85) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 27 | `AXIOS-009` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:22](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L22) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 28 | `AXIOS-009` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:71](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L71) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 29 | `AXIOS-010` | [backend/src/services/lnbitsHelpers.ts:269](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L269) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 30 | `AXIOS-010` | [backend/src/services/lnbitsHelpers.ts:517](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L517) | A condition decides whether axios#default.post runs |
| 31 | `AXIOS-010` | [backend/src/services/lnbitsHelpers.ts:695](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L695) | Cannot verify axios#default.put transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 32 | `AXIOS-010` | [backend/src/services/lnbitsHelpers.ts:719](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L719) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 33 | `AXIOS-010` | [backend/tests/integration/lib/frontend/FrontendWithAuth.ts:89](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/frontend/FrontendWithAuth.ts#L89) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 34 | `AXIOS-010` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:34](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L34) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 35 | `AXIOS-010` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:53](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L53) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 36 | `AXIOS-010` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:142](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L142) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 37 | `AXIOS-011` | [backend/src/services/jwt.ts:25](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/jwt.ts#L25) | Cannot verify axios#default validateStatus |
| 38 | `AXIOS-012` | [backend/src/services/lnbitsHelpers.ts:145](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L145) | Cannot verify axios#default.get validateStatus |
| 39 | `AXIOS-012` | [backend/src/services/lnbitsHelpers.ts:202](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L202) | Cannot verify axios#default.get validateStatus |
| 40 | `AXIOS-012` | [backend/src/services/lnbitsHelpers.ts:294](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L294) | A condition decides whether axios#default.delete runs |
| 41 | `AXIOS-012` | [backend/src/services/lnbitsHelpers.ts:712](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L712) | Cannot verify axios#default.delete validateStatus |
| 42 | `AXIOS-012` | [backend/src/services/lnbitsHelpers.ts:744](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L744) | Cannot verify axios#default.get validateStatus |
| 43 | `AXIOS-012` | [backend/tests/integration/lib/frontend/FrontendWithAuth.ts:81](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/frontend/FrontendWithAuth.ts#L81) | Cannot verify axios#default.get validateStatus |
| 44 | `AXIOS-012` | [backend/tests/integration/lib/frontend/FrontendWithAuth.ts:85](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/frontend/FrontendWithAuth.ts#L85) | Cannot verify axios#default.get validateStatus |
| 45 | `AXIOS-012` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:22](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L22) | Cannot verify axios#default.get validateStatus |
| 46 | `AXIOS-012` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:71](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L71) | Cannot verify axios#default.get validateStatus |
| 47 | `AXIOS-013` | [backend/src/services/lnbitsHelpers.ts:269](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L269) | Cannot verify axios#default.post validateStatus |
| 48 | `AXIOS-013` | [backend/src/services/lnbitsHelpers.ts:517](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L517) | A condition decides whether axios#default.post runs |
| 49 | `AXIOS-013` | [backend/src/services/lnbitsHelpers.ts:695](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L695) | Cannot verify axios#default.put validateStatus |
| 50 | `AXIOS-013` | [backend/src/services/lnbitsHelpers.ts:719](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/services/lnbitsHelpers.ts#L719) | Cannot verify axios#default.post validateStatus |
| 51 | `AXIOS-013` | [backend/tests/integration/lib/frontend/FrontendWithAuth.ts:89](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/frontend/FrontendWithAuth.ts#L89) | Cannot verify axios#default.post validateStatus |
| 52 | `AXIOS-013` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:34](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L34) | Cannot verify axios#default.post validateStatus |
| 53 | `AXIOS-013` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:53](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L53) | Cannot verify axios#default.post validateStatus |
| 54 | `AXIOS-013` | [backend/tests/integration/lib/lightning/LNBitsWallet.ts:142](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/lightning/LNBitsWallet.ts#L142) | Cannot verify axios#default.post validateStatus |
| 55 | `EXPRESS-005` | [backend/src/app.ts:37](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L37) | Unresolved condition argument of express#default |
| 56 | `EXPRESS-005` | [backend/src/app.ts:38](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L38) | Unresolved condition argument of express#default |
| 57 | `EXPRESS-005` | [backend/src/app.ts:39](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L39) | Unresolved condition argument of express#default |
| 58 | `EXPRESS-005` | [backend/src/app.ts:40](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L40) | Unresolved condition argument of express#default |
| 59 | `EXPRESS-005` | [backend/src/app.ts:41](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L41) | Unresolved condition argument of express#default |
| 60 | `EXPRESS-005` | [backend/src/app.ts:42](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L42) | Unresolved condition argument of express#default |
| 61 | `EXPRESS-005` | [backend/src/app.ts:43](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L43) | Unresolved condition argument of express#default |
| 62 | `EXPRESS-005` | [backend/src/app.ts:44](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L44) | Unresolved condition argument of express#default |
| 63 | `EXPRESS-005` | [backend/src/app.ts:45](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L45) | Unresolved condition argument of express#default |
| 64 | `EXPRESS-005` | [backend/src/app.ts:46](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L46) | Unresolved condition argument of express#default |
| 65 | `EXPRESS-005` | [backend/src/app.ts:47](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L47) | Unresolved condition argument of express#default |
| 66 | `EXPRESS-005` | [backend/src/app.ts:48](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L48) | Unresolved condition argument of express#default |
| 67 | `EXPRESS-005` | [backend/src/app.ts:58](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/app.ts#L58) | Unresolved condition argument of express#default |
| 68 | `EXPRESS-007` | [backend/src/api/cardLogos.ts:18](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/cardLogos.ts#L18) | A condition decides whether express#Router runs |
| 69 | `EXPRESS-007` | [backend/src/api/landingPages.ts:18](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/landingPages.ts#L18) | A condition decides whether express#Router runs |
| 70 | `EXPRESS-007` | [backend/src/api/set.ts:39](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/set.ts#L39) | A condition decides whether express#Router runs |
| 71 | `EXPRESS-007` | [backend/src/api/set.ts:72](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/set.ts#L72) | A condition decides whether express#Router runs |
| 72 | `EXPRESS-007` | [backend/src/api/set.ts:142](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/set.ts#L142) | A condition decides whether express#Router runs |
| 73 | `EXPRESS-022` | [backend/src/api/card.ts:112](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/card.ts#L112) | Unresolved argument of express#Router |
| 74 | `EXPRESS-022` | [backend/src/api/invoice.ts:32](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/invoice.ts#L32) | Unresolved argument of express#Router |
| 75 | `EXPRESS-022` | [backend/src/api/invoice.ts:249](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/invoice.ts#L249) | Unresolved argument of express#Router |
| 76 | `EXPRESS-022` | [backend/src/api/invoice.ts:256](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/invoice.ts#L256) | Unresolved argument of express#Router |
| 77 | `EXPRESS-022` | [backend/src/api/lnurl.ts:305](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/lnurl.ts#L305) | Unresolved argument of express#Router |
| 78 | `EXPRESS-022` | [backend/src/api/lnurlp.ts:202](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/lnurlp.ts#L202) | Unresolved argument of express#Router |
| 79 | `EXPRESS-022` | [backend/src/api/lnurlp.ts:209](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/lnurlp.ts#L209) | Unresolved argument of express#Router |
| 80 | `EXPRESS-022` | [backend/src/api/lnurlp.ts:296](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/lnurlp.ts#L296) | Unresolved argument of express#Router |
| 81 | `EXPRESS-022` | [backend/src/api/lnurlp.ts:384](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/lnurlp.ts#L384) | Unresolved argument of express#Router |
| 82 | `EXPRESS-022` | [backend/src/api/set.ts:241](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/set.ts#L241) | Unresolved argument of express#Router |
| 83 | `EXPRESS-022` | [backend/src/api/withdraw.ts:100](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/withdraw.ts#L100) | Unresolved argument of express#Router |
| 84 | `EXPRESS-022` | [backend/src/api/withdraw.ts:107](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/api/withdraw.ts#L107) | Unresolved argument of express#Router |
| 85 | `JOSE-005` | [backend/tests/integration/lib/frontend/FrontendWithAuth.ts:144](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/tests/integration/lib/frontend/FrontendWithAuth.ts#L144) | Unresolved argument of jose#decodeJwt |
| 86 | `JOSE-011` | [shared/src/modules/Jwt/JwtIssuer.ts:26](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/shared/src/modules/Jwt/JwtIssuer.ts#L26) | Unresolved argument of jose#SignJWT |
| 87 | `TRPC-009` | [backend/src/auth/trpc/trpc.ts:25](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/auth/trpc/trpc.ts#L25) | Cannot verify @trpc/server#initTRPC.context.meta transformer |
| 88 | `TRPC-009` | [backend/src/trpc/trpc.ts:32](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/trpc/trpc.ts#L32) | Cannot verify @trpc/server#initTRPC.context.meta transformer |
| 89 | `TRPC-016` | [backend/src/auth/trpc/router/lnurlAuth.ts:92](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/auth/trpc/router/lnurlAuth.ts#L92) | Unresolved argument of @trpc/server#tracked |
| 90 | `VITE-007` | [frontend/vite.config.ts:8](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/frontend/vite.config.ts#L8) | Unresolved argument of vite#loadEnv |
| 91 | `VUE-005` | [frontend/src/main.ts:15](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/frontend/src/main.ts#L15) | Unresolved argument of vue#createApp |
| 92 | `VUE-007` | [frontend/src/main.ts:16](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/frontend/src/main.ts#L16) | Unresolved argument of vue#createApp |
| 93 | `VUE-007` | [frontend/src/main.ts:18](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/frontend/src/main.ts#L18) | Unresolved argument of vue#createApp |
| 94 | `VUE-007` | [frontend/src/main.ts:19](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/frontend/src/main.ts#L19) | Unresolved argument of vue#createApp |
| 95 | `VUE-010` | [frontend/src/modules/useSetSettingsFromUrl.ts:37](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/frontend/src/modules/useSetSettingsFromUrl.ts#L37) | Unresolved argument of vue#reactive |
| 96 | `ZOD-056` | [backend/src/constants.ts:35](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/constants.ts#L35) | A condition decides whether zod#default.string runs |
| 97 | `ZOD-056` | [backend/src/constants.ts:60](https://github.com/Satoshi-Engineering/tipcards/blob/ea4d1f83dbce9788ac47ff8655694f685bfd4ed1/backend/src/constants.ts#L60) | A condition decides whether zod#default.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 439 | 2 | 0 |
| `axios` | 1.21.0 | 0 | 131 | 54 | 86 |
| `vitest` | 5.1.0 | 0 | 133 | 0 | 0 |
| `express` | 5.3.0 | 0 | 69 | 30 | 0 |
| `vue` | 3.5.44 | 0 | 54 | 5 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 16 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 14 |
| `jose` | 6.2.15 | 0 | 8 | 2 | 0 |
| `@trpc/server` | 11.23.0 | 0 | 4 | 3 | 0 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `vite` | 8.3.5 | 0 | 1 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **857** | **97** | **100** |

<details>
<summary>Results by rule (56 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 67 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 41 | 9 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 9 | 8 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 11 | 9 | 30 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 8 | 7 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 9 | 40 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 8 | 9 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 16 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 4 | 13 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 47 | 5 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 18 | 12 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 7 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 2 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 2 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 2 | 0 |
| [`TRPC-016`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/stream/tracked.ts#L46-L66) | 0 | 0 | 1 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 70 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 44 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 19 | 0 | 0 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 1 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 0 | 1 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 1 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 3 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 14 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 38 | 0 | 0 |
| [`VUE-010`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/reactive.ts#L269-L277) | 0 | 0 | 1 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 85 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 20 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 324 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `cookie-parser`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 74 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dbml/core`, `@eslint/js`, `@pinia/testing`, `@playwright/test`, `@popperjs/core`, `@rushstack/eslint-patch`, `@tailwindcss/vite`, `@trpc/client`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/express-http-proxy`, `@types/file-saver`, `@types/http-proxy`, `@types/jsdom`, `@types/lodash.debounce`, `@types/lodash.isequal`, `@types/lodash.throttle`, `@types/luxon`, `@types/node`, `@types/node-cron`, `@types/qrcode-svg`, `@types/secp256k1`, `@vitejs/plugin-vue`, `@vitest/eslint-plugin`, `@vue/devtools-api`, `@vue/eslint-config-prettier`, `@vue/eslint-config-typescript`, `@vue/test-utils`, `@vue/tsconfig`, `@vueuse/core`, `bech32`, `better-npm-audit`, `bip32`, `bip39`, `body-parser`, `bolt11`, `buffer`, `canvg`, `changelogen`, `console-hooks`, `dompurify`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-plugin-vue`, `express-http-proxy`, `file-saver`, `globals`, `http-proxy`, `http-proxy-rules`, `jsdom`, `jszip`, `lnurl`, `lodash.debounce`, `lodash.isequal`, `lodash.throttle`, `luxon`, `memfs`, `node-cron`, `pinia`, `postgres`, `qrcode-svg`, `secp256k1`, `start-server-and-test`, `superjson`, `telegram-sender`, `tiny-secp256k1`, `tsc-alias`, `tsx`, `typescript`, `vue-i18n`, `vue-router`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Satoshi-Engineering/tipcards.git
cd tipcards
git checkout ea4d1f83dbce9788ac47ff8655694f685bfd4ed1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
