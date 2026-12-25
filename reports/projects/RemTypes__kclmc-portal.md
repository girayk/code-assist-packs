# RemTypes/kclmc-portal

The scan reported no problems. 92 of the 1,437 checks stayed open.

| | |
|---|---|
| Project | [RemTypes/kclmc-portal](https://github.com/RemTypes/kclmc-portal) |
| Commit | [`56c1b70`](https://github.com/RemTypes/kclmc-portal/tree/56c1b7008ecfc30ae9fe24a13197b77e7396f01a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 147 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,437 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 515 | The code follows the rule |
| Open | 92 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 830 | The rule does not concern this place or the installed version |
| **Total** | **1,437** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [RemTypes__kclmc-portal.csv](RemTypes__kclmc-portal.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 43 | Another function builds it. |
| The call cannot be followed | 29 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 12 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **92** | |

<details>
<summary>All 92 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [lib/auth/better-auth.ts:70](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/lib/auth/better-auth.ts#L70) | Cannot verify better-auth#betterAuth secret |
| 2 | `NEXT-FETCH-001` | [app/(kclmc)/guides/page.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/%28kclmc%29/guides/page.tsx#L1) | Unsupported view flow |
| 3 | `NEXT-FETCH-001` | [app/admin/layout.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/admin/layout.tsx#L1) | Unsupported view flow |
| 4 | `NEXT-FETCH-001` | [app/admin/ml/layout.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/admin/ml/layout.tsx#L1) | Unsupported view flow |
| 5 | `NEXT-FETCH-001` | [app/status/layout.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/status/layout.tsx#L1) | Unsupported view flow |
| 6 | `NEXT-HANDLER-001` | [app/(auth)/auth/callback/route.ts:4](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/%28auth%29/auth/callback/route.ts#L4) | Unresolved result flow for GET |
| 7 | `NEXT-HANDLER-001` | [app/api/admin/bmc-insurance/route.ts:15](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/admin/bmc-insurance/route.ts#L15) | Unresolved result flow for POST |
| 8 | `NEXT-HANDLER-001` | [app/api/admin/bmc-insurance/route.ts:468](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/admin/bmc-insurance/route.ts#L468) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [app/api/admin/reset-2fa/route.ts:11](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/admin/reset-2fa/route.ts#L11) | Unresolved entry GET |
| 10 | `NEXT-HANDLER-001` | [app/api/admin/reset-2fa/route.ts:54](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/admin/reset-2fa/route.ts#L54) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:8](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/%5B...all%5D/route.ts#L8) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:8](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/%5B...all%5D/route.ts#L8) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [app/api/auth/forgot-password/route.ts:18](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/forgot-password/route.ts#L18) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [app/api/auth/login/route.ts:9](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/login/route.ts#L9) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/auth/logout/route.ts:7](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/logout/route.ts#L7) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [app/api/auth/me/route.ts:7](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/me/route.ts#L7) | Unresolved entry GET |
| 17 | `NEXT-HANDLER-001` | [app/api/auth/reset-password/route.ts:20](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/reset-password/route.ts#L20) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [app/api/auth/setup-2fa/route.ts:10](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/setup-2fa/route.ts#L10) | Unresolved entry GET |
| 19 | `NEXT-HANDLER-001` | [app/api/auth/setup-2fa/route.ts:64](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/setup-2fa/route.ts#L64) | Unresolved entry POST |
| 20 | `NEXT-HANDLER-001` | [app/api/auth/signup/route.ts:21](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/signup/route.ts#L21) | Unresolved result flow for POST |
| 21 | `NEXT-HANDLER-001` | [app/api/auth/verify-2fa/route.ts:9](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/verify-2fa/route.ts#L9) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [app/api/health/route.ts:8](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/health/route.ts#L8) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [app/api/links/route.ts:23](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/links/route.ts#L23) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [app/api/links/route.ts:87](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/links/route.ts#L87) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [app/api/links/route.ts:150](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/links/route.ts#L150) | Unresolved result flow for PATCH |
| 26 | `NEXT-HANDLER-001` | [app/api/links/route.ts:210](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/links/route.ts#L210) | Unresolved result flow for DELETE |
| 27 | `NEXT-HANDLER-001` | [app/api/membership/route.ts:11](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/membership/route.ts#L11) | Unresolved entry GET |
| 28 | `NEXT-HANDLER-001` | [app/api/membership/route.ts:33](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/membership/route.ts#L33) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [app/api/orders/route.ts:46](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/orders/route.ts#L46) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [app/api/orders/route.ts:146](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/orders/route.ts#L146) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [app/api/orders/route.ts:231](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/orders/route.ts#L231) | Unresolved result flow for PUT |
| 32 | `NEXT-HANDLER-001` | [app/api/reconcile/route.ts:6](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/reconcile/route.ts#L6) | Unresolved result flow for POST |
| 33 | `NEXT-HANDLER-001` | [app/api/roster/link/route.ts:11](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/roster/link/route.ts#L11) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [app/api/roster/route.ts:9](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/roster/route.ts#L9) | Unresolved entry GET |
| 35 | `NEXT-HANDLER-001` | [app/api/roster/route.ts:32](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/roster/route.ts#L32) | Unresolved result flow for POST |
| 36 | `NEXT-HANDLER-001` | [app/api/roster/route.ts:91](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/roster/route.ts#L91) | Unresolved result flow for PATCH |
| 37 | `NEXT-HANDLER-001` | [app/api/roster/route.ts:160](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/roster/route.ts#L160) | Unresolved result flow for DELETE |
| 38 | `NEXT-HANDLER-001` | [app/api/telemetry/route.ts:7](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/telemetry/route.ts#L7) | Unresolved entry GET |
| 39 | `NEXT-HANDLER-001` | [app/api/telemetry/route.ts:35](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/telemetry/route.ts#L35) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [app/api/verify/\[membershipId\]/route.ts:28](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/verify/%5BmembershipId%5D/route.ts#L28) | Unresolved result flow for GET |
| 41 | `NEXT-HANDLER-001` | [app/api/whatsapp/join/route.ts:22](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/whatsapp/join/route.ts#L22) | Unresolved result flow for GET |
| 42 | `NEXT-ISR-001` | [app/(auth)/auth/callback/route.ts:4](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/%28auth%29/auth/callback/route.ts#L4) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [app/api/admin/bmc-insurance/route.ts:15](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/admin/bmc-insurance/route.ts#L15) | Unsupported invocation path |
| 44 | `NEXT-ISR-001` | [app/api/admin/bmc-insurance/route.ts:468](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/admin/bmc-insurance/route.ts#L468) | Unsupported invocation path |
| 45 | `NEXT-ISR-001` | [app/api/admin/reset-2fa/route.ts:11](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/admin/reset-2fa/route.ts#L11) | Unresolved entry GET |
| 46 | `NEXT-ISR-001` | [app/api/admin/reset-2fa/route.ts:54](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/admin/reset-2fa/route.ts#L54) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:111](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/%5B...all%5D/route.ts#L111) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:112](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/%5B...all%5D/route.ts#L112) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [app/api/auth/forgot-password/route.ts:18](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/forgot-password/route.ts#L18) | Unresolved invocation target |
| 50 | `NEXT-ISR-001` | [app/api/auth/login/route.ts:9](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/login/route.ts#L9) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [app/api/auth/logout/route.ts:7](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/logout/route.ts#L7) | Unresolved invocation target |
| 52 | `NEXT-ISR-001` | [app/api/auth/me/route.ts:7](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/me/route.ts#L7) | Unresolved entry GET |
| 53 | `NEXT-ISR-001` | [app/api/auth/reset-password/route.ts:20](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/reset-password/route.ts#L20) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [app/api/auth/setup-2fa/route.ts:10](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/setup-2fa/route.ts#L10) | Unresolved entry GET |
| 55 | `NEXT-ISR-001` | [app/api/auth/setup-2fa/route.ts:64](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/setup-2fa/route.ts#L64) | Unresolved entry POST |
| 56 | `NEXT-ISR-001` | [app/api/auth/signup/route.ts:21](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/signup/route.ts#L21) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [app/api/auth/verify-2fa/route.ts:9](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/auth/verify-2fa/route.ts#L9) | Unresolved invocation target |
| 58 | `NEXT-ISR-001` | [app/api/health/route.ts:8](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/health/route.ts#L8) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [app/api/links/route.ts:23](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/links/route.ts#L23) | Unsupported invocation path |
| 60 | `NEXT-ISR-001` | [app/api/links/route.ts:87](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/links/route.ts#L87) | Unsupported invocation path |
| 61 | `NEXT-ISR-001` | [app/api/links/route.ts:150](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/links/route.ts#L150) | Unsupported invocation path |
| 62 | `NEXT-ISR-001` | [app/api/links/route.ts:210](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/links/route.ts#L210) | Unsupported invocation path |
| 63 | `NEXT-ISR-001` | [app/api/membership/route.ts:11](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/membership/route.ts#L11) | Unresolved entry GET |
| 64 | `NEXT-ISR-001` | [app/api/membership/route.ts:33](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/membership/route.ts#L33) | Unsupported invocation path |
| 65 | `NEXT-ISR-001` | [app/api/orders/route.ts:46](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/orders/route.ts#L46) | Unresolved invocation target |
| 66 | `NEXT-ISR-001` | [app/api/orders/route.ts:146](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/orders/route.ts#L146) | Unsupported invocation path |
| 67 | `NEXT-ISR-001` | [app/api/orders/route.ts:231](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/orders/route.ts#L231) | Unsupported invocation path |
| 68 | `NEXT-ISR-001` | [app/api/reconcile/route.ts:6](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/reconcile/route.ts#L6) | Unsupported invocation path |
| 69 | `NEXT-ISR-001` | [app/api/roster/link/route.ts:11](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/roster/link/route.ts#L11) | Unsupported invocation path |
| 70 | `NEXT-ISR-001` | [app/api/roster/route.ts:9](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/roster/route.ts#L9) | Unresolved entry GET |
| 71 | `NEXT-ISR-001` | [app/api/roster/route.ts:32](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/roster/route.ts#L32) | Unsupported invocation path |
| 72 | `NEXT-ISR-001` | [app/api/roster/route.ts:91](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/roster/route.ts#L91) | Unsupported invocation path |
| 73 | `NEXT-ISR-001` | [app/api/roster/route.ts:160](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/roster/route.ts#L160) | Unsupported invocation path |
| 74 | `NEXT-ISR-001` | [app/api/telemetry/route.ts:7](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/telemetry/route.ts#L7) | Unresolved entry GET |
| 75 | `NEXT-ISR-001` | [app/api/telemetry/route.ts:35](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/telemetry/route.ts#L35) | Unsupported invocation path |
| 76 | `NEXT-ISR-001` | [app/api/verify/\[membershipId\]/route.ts:28](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/verify/%5BmembershipId%5D/route.ts#L28) | Unresolved invocation target |
| 77 | `NEXT-ISR-001` | [app/api/whatsapp/join/route.ts:22](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/api/whatsapp/join/route.ts#L22) | Unsupported invocation path |
| 78 | `NEXT-LINK-001` | [app/admin/modules/page.tsx:195](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/admin/modules/page.tsx#L195) | Cannot verify next/link#default href, as |
| 79 | `NEXT-LINK-001` | [app/links/page.tsx:168](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/links/page.tsx#L168) | Cannot verify next/link#default href, as |
| 80 | `NEXT-LINK-001` | [components/AdminNav.tsx:37](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/components/AdminNav.tsx#L37) | Cannot verify next/link#default href, as |
| 81 | `NEXT-RSC-001` | [app/(kclmc)/guides/page.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/%28kclmc%29/guides/page.tsx#L1) | Unsupported view flow |
| 82 | `NEXT-RSC-001` | [app/admin/layout.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/admin/layout.tsx#L1) | Unsupported view flow |
| 83 | `NEXT-RSC-001` | [app/admin/ml/layout.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/admin/ml/layout.tsx#L1) | Unsupported view flow |
| 84 | `NEXT-RSC-001` | [app/status/layout.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/status/layout.tsx#L1) | Unsupported view flow |
| 85 | `NEXT-SCRIPT-001` | [app/(kclmc)/guides/page.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/%28kclmc%29/guides/page.tsx#L1) | Unsupported view flow |
| 86 | `NEXT-SCRIPT-001` | [app/admin/layout.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/admin/layout.tsx#L1) | Unsupported view flow |
| 87 | `NEXT-SCRIPT-001` | [app/admin/ml/layout.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/admin/ml/layout.tsx#L1) | Unsupported view flow |
| 88 | `NEXT-SCRIPT-001` | [app/status/layout.tsx:1](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/app/status/layout.tsx#L1) | Unsupported view flow |
| 89 | `SUPABASE-002` | [scripts/backup\_database.ts:36](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/scripts/backup_database.ts#L36) | Unresolved argument of @supabase/supabase-js#createClient |
| 90 | `SUPABASE-002` | [scripts/migrate\_supabase\_to\_d1.ts:36](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/scripts/migrate_supabase_to_d1.ts#L36) | Unresolved argument of @supabase/supabase-js#createClient |
| 91 | `SUPABASE-003` | [scripts/backup\_database.ts:36](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/scripts/backup_database.ts#L36) | Unresolved argument of @supabase/supabase-js#createClient |
| 92 | `SUPABASE-003` | [scripts/migrate\_supabase\_to\_d1.ts:36](https://github.com/RemTypes/kclmc-portal/blob/56c1b7008ecfc30ae9fe24a13197b77e7396f01a/scripts/migrate_supabase_to_d1.ts#L36) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.5 | 0 | 382 | 87 | 828 |
| `vitest` | 5.0.3 | 0 | 57 | 0 | 0 |
| `react` | 19.3.0 | 0 | 56 | 0 | 0 |
| `kysely` | 0.29.7 | 0 | 15 | 0 | 0 |
| `@supabase/supabase-js` | 2.117.0 | 0 | 2 | 4 | 0 |
| `better-auth` | 1.7.12 | 0 | 3 | 1 | 2 |
| `playwright` | 1.64.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **515** | **92** | **830** |

<details>
<summary>Results by rule (42 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 2 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 1 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 2 |
| [`KYSELY-002`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/src/kysely.ts#L123-L127) | 0 | 1 | 0 | 0 |
| [`KYSELY-004`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/site/docs/execution.mdx#L39-L42) | 0 | 14 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 284 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 53 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 284 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 40 | 0 | 58 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 25 | 4 | 20 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 30 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 1 | 36 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 4 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 1 | 36 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 97 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 49 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 78 | 4 | 20 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 37 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 71 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 4 | 4 | 40 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 24 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 28 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 2 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 25 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 27 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `playwright`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@opennextjs/cloudflare`, `@supabase/ssr`, `@types/canvas-confetti`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `canvas-confetti`, `kysely-d1`, `postcss`, `qrcode.react`, `tsx`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/RemTypes/kclmc-portal.git
cd kclmc-portal
git checkout 56c1b7008ecfc30ae9fe24a13197b77e7396f01a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
