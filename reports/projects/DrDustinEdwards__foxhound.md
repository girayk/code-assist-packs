# DrDustinEdwards/foxhound

The scan reported no problems. 176 of the 1,578 checks stayed open.

| | |
|---|---|
| Project | [DrDustinEdwards/foxhound](https://github.com/DrDustinEdwards/foxhound) |
| Commit | [`87c6f37`](https://github.com/DrDustinEdwards/foxhound/tree/87c6f37dd6a6248baf32186fb547b7668443c153) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,111 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,578 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,386 | The code follows the rule |
| Open | 176 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **1,578** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DrDustinEdwards__foxhound.csv](DrDustinEdwards__foxhound.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 138 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 38 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **176** | |

<details>
<summary>All 176 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [app/lib/auth/auth.server.ts:55](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/auth/auth.server.ts#L55) | Cannot verify better-auth/minimal#betterAuth secret |
| 2 | `BETTER-AUTH-004` | [app/lib/auth/generate.config.ts:12](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/auth/generate.config.ts#L12) | Cannot verify better-auth#betterAuth secret |
| 3 | `BETTER-AUTH-005` | [app/lib/auth/auth.server.ts:55](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/auth/auth.server.ts#L55) | Cannot verify better-auth/minimal#betterAuth secrets |
| 4 | `BETTER-AUTH-005` | [app/lib/auth/generate.config.ts:12](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/auth/generate.config.ts#L12) | Cannot verify better-auth#betterAuth secrets |
| 5 | `BETTER-AUTH-005` | [test/oauth-no-google-tokens.test.ts:36](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/test/oauth-no-google-tokens.test.ts#L36) | Cannot verify better-auth#betterAuth secrets |
| 6 | `BETTER-AUTH-005` | [test/settings-account-devices.test.ts:25](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/test/settings-account-devices.test.ts#L25) | Cannot verify better-auth#betterAuth secrets |
| 7 | `DRIZZLE-005` | [app/lib/disputes/approval.server.ts:69](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/disputes/approval.server.ts#L69) | Unresolved argument of drizzle-orm#sql.join |
| 8 | `DRIZZLE-006` | [app/lib/audit/monthly.server.ts:260](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/audit/monthly.server.ts#L260) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 9 | `DRIZZLE-006` | [app/lib/audit/monthly.server.ts:289](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/audit/monthly.server.ts#L289) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 10 | `DRIZZLE-006` | [app/lib/settings/sender-domain.server.ts:160](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/settings/sender-domain.server.ts#L160) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 11 | `DRIZZLE-006` | [app/lib/settings/sender-domain.server.ts:280](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/settings/sender-domain.server.ts#L280) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 12 | `DRIZZLE-006` | [app/lib/stripe-app/link.server.ts:219](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/stripe-app/link.server.ts#L219) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 13 | `DRIZZLE-006` | [app/routes/stripe-app/installed.tsx:197](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/installed.tsx#L197) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 14 | `DRIZZLE-008` | [app/lib/intelligence/sync.server.ts:355](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/intelligence/sync.server.ts#L355) | Unresolved argument of drizzle-orm#sql.raw |
| 15 | `DRIZZLE-018` | [app/lib/stripe-app/link.server.ts:407](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/stripe-app/link.server.ts#L407) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 16 | `DRIZZLE-022` | [app/lib/stripe-app/link.server.ts:407](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/stripe-app/link.server.ts#L407) | A condition decides whether drizzle-orm/d1#drizzle runs |
| 17 | `REACT-ROUTER-008` | [app/lib/audit/run-now.server.ts:57](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/audit/run-now.server.ts#L57) | Unresolved argument of react-router#redirect |
| 18 | `REACT-ROUTER-008` | [app/lib/auth/guards.ts:115](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/auth/guards.ts#L115) | A condition decides whether react-router#redirect runs |
| 19 | `REACT-ROUTER-008` | [app/lib/auth/guards.ts:145](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/auth/guards.ts#L145) | A condition decides whether react-router#redirect runs |
| 20 | `REACT-ROUTER-008` | [app/lib/auth/guards.ts:161](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/auth/guards.ts#L161) | Unresolved argument of react-router#redirect |
| 21 | `REACT-ROUTER-008` | [app/lib/auth/sign-in-link.server.ts:63](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/auth/sign-in-link.server.ts#L63) | A condition decides whether react-router#redirect runs |
| 22 | `REACT-ROUTER-008` | [app/lib/card-update/one-time.server.ts:161](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/card-update/one-time.server.ts#L161) | A condition decides whether react-router#redirect runs |
| 23 | `REACT-ROUTER-008` | [app/lib/card-update/resubscribe.server.ts:121](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/card-update/resubscribe.server.ts#L121) | Unresolved argument of react-router#redirect |
| 24 | `REACT-ROUTER-008` | [app/lib/marketing/demo-entry.server.ts:24](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/marketing/demo-entry.server.ts#L24) | Unresolved argument of react-router#redirect |
| 25 | `REACT-ROUTER-008` | [app/routes/admin/view-as-stop.ts:20](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/view-as-stop.ts#L20) | Unresolved argument of react-router#redirect |
| 26 | `REACT-ROUTER-008` | [app/routes/api/account-switch.ts:36](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/api/account-switch.ts#L36) | Unresolved argument of react-router#redirect |
| 27 | `REACT-ROUTER-008` | [app/routes/app/billing/index.tsx:55](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/billing/index.tsx#L55) | A condition decides whether react-router#redirect runs |
| 28 | `REACT-ROUTER-008` | [app/routes/app/billing/index.tsx:63](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/billing/index.tsx#L63) | A condition decides whether react-router#redirect runs |
| 29 | `REACT-ROUTER-008` | [app/routes/app/billing/index.tsx:117](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/billing/index.tsx#L117) | Unresolved argument of react-router#redirect |
| 30 | `REACT-ROUTER-008` | [app/routes/app/disputes/detail.action.server.ts:258](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L258) | A condition decides whether react-router#redirect runs |
| 31 | `REACT-ROUTER-008` | [app/routes/app/open.tsx:28](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/open.tsx#L28) | A condition decides whether react-router#redirect runs |
| 32 | `REACT-ROUTER-008` | [app/routes/app/settings/account.tsx:164](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/account.tsx#L164) | A condition decides whether react-router#redirect runs |
| 33 | `REACT-ROUTER-008` | [app/routes/app/settings/account.tsx:291](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/account.tsx#L291) | Unresolved argument of react-router#redirect |
| 34 | `REACT-ROUTER-008` | [app/routes/audit/callback.ts:30](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/audit/callback.ts#L30) | Unresolved argument of react-router#redirect |
| 35 | `REACT-ROUTER-008` | [app/routes/audit/callback.ts:84](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/audit/callback.ts#L84) | Unresolved argument of react-router#redirect |
| 36 | `REACT-ROUTER-008` | [app/routes/audit/connect.tsx:83](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/audit/connect.tsx#L83) | A condition decides whether react-router#redirect runs |
| 37 | `REACT-ROUTER-008` | [app/routes/audit/connect.tsx:91](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/audit/connect.tsx#L91) | Unresolved argument of react-router#redirect |
| 38 | `REACT-ROUTER-008` | [app/routes/audit/results.tsx:58](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/audit/results.tsx#L58) | A condition decides whether react-router#redirect runs |
| 39 | `REACT-ROUTER-008` | [app/routes/audit/results.tsx:62](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/audit/results.tsx#L62) | A condition decides whether react-router#redirect runs |
| 40 | `REACT-ROUTER-008` | [app/routes/auth/connect.tsx:60](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/connect.tsx#L60) | A condition decides whether react-router#redirect runs |
| 41 | `REACT-ROUTER-008` | [app/routes/auth/connect.tsx:124](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/connect.tsx#L124) | A condition decides whether react-router#redirect runs |
| 42 | `REACT-ROUTER-008` | [app/routes/auth/connect.tsx:155](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/connect.tsx#L155) | Unresolved argument of react-router#redirect |
| 43 | `REACT-ROUTER-008` | [app/routes/auth/invite.tsx:86](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/invite.tsx#L86) | A condition decides whether react-router#redirect runs |
| 44 | `REACT-ROUTER-008` | [app/routes/auth/login.tsx:44](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/login.tsx#L44) | A condition decides whether react-router#redirect runs |
| 45 | `REACT-ROUTER-008` | [app/routes/auth/passkey-offer.tsx:46](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/passkey-offer.tsx#L46) | A condition decides whether react-router#redirect runs |
| 46 | `REACT-ROUTER-008` | [app/routes/auth/passkey-offer.tsx:54](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/passkey-offer.tsx#L54) | Unresolved argument of react-router#redirect |
| 47 | `REACT-ROUTER-008` | [app/routes/auth/signup.tsx:44](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/signup.tsx#L44) | A condition decides whether react-router#redirect runs |
| 48 | `REACT-ROUTER-008` | [app/routes/auth/social-start.ts:54](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/social-start.ts#L54) | A condition decides whether react-router#redirect runs |
| 49 | `REACT-ROUTER-008` | [app/routes/auth/social-start.ts:56](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/social-start.ts#L56) | Unresolved argument of react-router#redirect |
| 50 | `REACT-ROUTER-008` | [app/routes/decline-codes/code.tsx:33](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/decline-codes/code.tsx#L33) | A condition decides whether react-router#redirect runs |
| 51 | `REACT-ROUTER-008` | [app/routes/demo/exit.ts:13](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/demo/exit.ts#L13) | Unresolved argument of react-router#redirect |
| 52 | `REACT-ROUTER-008` | [app/routes/oauth/authorize.tsx:82](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/oauth/authorize.tsx#L82) | Unresolved argument of react-router#redirect |
| 53 | `REACT-ROUTER-008` | [app/routes/oauth/authorize.tsx:164](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/oauth/authorize.tsx#L164) | A condition decides whether react-router#redirect runs |
| 54 | `REACT-ROUTER-008` | [app/routes/oauth/authorize.tsx:205](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/oauth/authorize.tsx#L205) | Unresolved argument of react-router#redirect |
| 55 | `REACT-ROUTER-008` | [app/routes/product-home.ts:19](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/product-home.ts#L19) | Unresolved argument of react-router#redirect |
| 56 | `REACT-ROUTER-008` | [app/routes/stripe-app/authorize.tsx:84](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/authorize.tsx#L84) | A condition decides whether react-router#redirect runs |
| 57 | `REACT-ROUTER-008` | [app/routes/stripe-app/authorize.tsx:108](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/authorize.tsx#L108) | A condition decides whether react-router#redirect runs |
| 58 | `REACT-ROUTER-008` | [app/routes/stripe-app/authorize.tsx:120](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/authorize.tsx#L120) | Unresolved argument of react-router#redirect |
| 59 | `REACT-ROUTER-008` | [app/routes/stripe-app/installed.tsx:109](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/installed.tsx#L109) | Unresolved argument of react-router#redirect |
| 60 | `REACT-ROUTER-008` | [app/routes/stripe-app/installed.tsx:143](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/installed.tsx#L143) | Unresolved argument of react-router#redirect |
| 61 | `REACT-ROUTER-008` | [app/routes/stripe-app/installed.tsx:223](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/installed.tsx#L223) | Unresolved argument of react-router#redirect |
| 62 | `REACT-ROUTER-008` | [app/routes/utility/card-update.tsx:124](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/utility/card-update.tsx#L124) | A condition decides whether react-router#redirect runs |
| 63 | `REACT-ROUTER-008` | [app/routes/utility/card-update.tsx:179](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/utility/card-update.tsx#L179) | A condition decides whether react-router#redirect runs |
| 64 | `REACT-ROUTER-008` | [app/routes/utility/card-update.tsx:196](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/utility/card-update.tsx#L196) | A condition decides whether react-router#redirect runs |
| 65 | `REACT-ROUTER-008` | [app/routes/utility/card-update.tsx:249](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/utility/card-update.tsx#L249) | A condition decides whether react-router#redirect runs |
| 66 | `REACT-ROUTER-008` | [app/routes/utility/card-update.tsx:281](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/utility/card-update.tsx#L281) | Unresolved argument of react-router#redirect |
| 67 | `REACT-ROUTER-009` | [app/lib/audit/run-now.server.ts:54](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/audit/run-now.server.ts#L54) | A condition decides whether react-router#data runs |
| 68 | `REACT-ROUTER-009` | [app/lib/auth/guards.ts:100](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/auth/guards.ts#L100) | A condition decides whether react-router#data runs |
| 69 | `REACT-ROUTER-009` | [app/lib/auth/guards.ts:136](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/auth/guards.ts#L136) | A condition decides whether react-router#data runs |
| 70 | `REACT-ROUTER-009` | [app/lib/card-update/resubscribe.server.ts:119](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/card-update/resubscribe.server.ts#L119) | A condition decides whether react-router#data runs |
| 71 | `REACT-ROUTER-009` | [app/lib/settings/alerts-section.server.ts:61](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/settings/alerts-section.server.ts#L61) | A condition decides whether react-router#data runs |
| 72 | `REACT-ROUTER-009` | [app/lib/settings/alerts-section.server.ts:78](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/settings/alerts-section.server.ts#L78) | A condition decides whether react-router#data runs |
| 73 | `REACT-ROUTER-009` | [app/lib/settings/alerts-section.server.ts:83](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/settings/alerts-section.server.ts#L83) | A condition decides whether react-router#data runs |
| 74 | `REACT-ROUTER-009` | [app/routes/admin/brake.tsx:57](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/brake.tsx#L57) | A condition decides whether react-router#data runs |
| 75 | `REACT-ROUTER-009` | [app/routes/admin/brake.tsx:66](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/brake.tsx#L66) | A condition decides whether react-router#data runs |
| 76 | `REACT-ROUTER-009` | [app/routes/admin/brake.tsx:81](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/brake.tsx#L81) | A condition decides whether react-router#data runs |
| 77 | `REACT-ROUTER-009` | [app/routes/admin/brake.tsx:89](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/brake.tsx#L89) | A condition decides whether react-router#data runs |
| 78 | `REACT-ROUTER-009` | [app/routes/admin/brake.tsx:95](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/brake.tsx#L95) | A condition decides whether react-router#data runs |
| 79 | `REACT-ROUTER-009` | [app/routes/admin/brake.tsx:102](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/brake.tsx#L102) | A condition decides whether react-router#data runs |
| 80 | `REACT-ROUTER-009` | [app/routes/admin/crons.tsx:60](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/crons.tsx#L60) | A condition decides whether react-router#data runs |
| 81 | `REACT-ROUTER-009` | [app/routes/admin/crons.tsx:64](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/crons.tsx#L64) | A condition decides whether react-router#data runs |
| 82 | `REACT-ROUTER-009` | [app/routes/admin/crons.tsx:69](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/crons.tsx#L69) | A condition decides whether react-router#data runs |
| 83 | `REACT-ROUTER-009` | [app/routes/admin/merchants/detail.tsx:91](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/merchants/detail.tsx#L91) | A condition decides whether react-router#data runs |
| 84 | `REACT-ROUTER-009` | [app/routes/admin/merchants/detail.tsx:97](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/merchants/detail.tsx#L97) | A condition decides whether react-router#data runs |
| 85 | `REACT-ROUTER-009` | [app/routes/admin/merchants/detail.tsx:102](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/merchants/detail.tsx#L102) | A condition decides whether react-router#data runs |
| 86 | `REACT-ROUTER-009` | [app/routes/admin/merchants/detail.tsx:108](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/merchants/detail.tsx#L108) | A condition decides whether react-router#data runs |
| 87 | `REACT-ROUTER-009` | [app/routes/admin/merchants/detail.tsx:130](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/merchants/detail.tsx#L130) | A condition decides whether react-router#data runs |
| 88 | `REACT-ROUTER-009` | [app/routes/admin/merchants/detail.tsx:137](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/merchants/detail.tsx#L137) | A condition decides whether react-router#data runs |
| 89 | `REACT-ROUTER-009` | [app/routes/admin/merchants/detail.tsx:156](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/merchants/detail.tsx#L156) | A condition decides whether react-router#data runs |
| 90 | `REACT-ROUTER-009` | [app/routes/admin/merchants/index.tsx:97](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/merchants/index.tsx#L97) | A condition decides whether react-router#data runs |
| 91 | `REACT-ROUTER-009` | [app/routes/admin/operations.tsx:85](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/operations.tsx#L85) | A condition decides whether react-router#data runs |
| 92 | `REACT-ROUTER-009` | [app/routes/admin/operations.tsx:95](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/operations.tsx#L95) | A condition decides whether react-router#data runs |
| 93 | `REACT-ROUTER-009` | [app/routes/admin/operations.tsx:101](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/operations.tsx#L101) | A condition decides whether react-router#data runs |
| 94 | `REACT-ROUTER-009` | [app/routes/admin/operations.tsx:102](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/operations.tsx#L102) | A condition decides whether react-router#data runs |
| 95 | `REACT-ROUTER-009` | [app/routes/admin/staged.tsx:71](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/staged.tsx#L71) | A condition decides whether react-router#data runs |
| 96 | `REACT-ROUTER-009` | [app/routes/admin/staged.tsx:72](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/staged.tsx#L72) | A condition decides whether react-router#data runs |
| 97 | `REACT-ROUTER-009` | [app/routes/admin/staged.tsx:77](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/staged.tsx#L77) | A condition decides whether react-router#data runs |
| 98 | `REACT-ROUTER-009` | [app/routes/admin/staged.tsx:78](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/staged.tsx#L78) | A condition decides whether react-router#data runs |
| 99 | `REACT-ROUTER-009` | [app/routes/admin/view-as.ts:15](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/admin/view-as.ts#L15) | A condition decides whether react-router#data runs |
| 100 | `REACT-ROUTER-009` | [app/routes/app/billing/index.tsx:97](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/billing/index.tsx#L97) | A condition decides whether react-router#data runs |
| 101 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:63](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L63) | A condition decides whether react-router#data runs |
| 102 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:68](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L68) | A condition decides whether react-router#data runs |
| 103 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:78](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L78) | A condition decides whether react-router#data runs |
| 104 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:124](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L124) | A condition decides whether react-router#data runs |
| 105 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:128](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L128) | A condition decides whether react-router#data runs |
| 106 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:137](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L137) | A condition decides whether react-router#data runs |
| 107 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:142](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L142) | A condition decides whether react-router#data runs |
| 108 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:161](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L161) | A condition decides whether react-router#data runs |
| 109 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:171](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L171) | A condition decides whether react-router#data runs |
| 110 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:172](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L172) | A condition decides whether react-router#data runs |
| 111 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:205](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L205) | A condition decides whether react-router#data runs |
| 112 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:215](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L215) | A condition decides whether react-router#data runs |
| 113 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:221](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L221) | A condition decides whether react-router#data runs |
| 114 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:242](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L242) | A condition decides whether react-router#data runs |
| 115 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:250](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L250) | A condition decides whether react-router#data runs |
| 116 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:267](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L267) | A condition decides whether react-router#data runs |
| 117 | `REACT-ROUTER-009` | [app/routes/app/disputes/detail.action.server.ts:268](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/detail.action.server.ts#L268) | A condition decides whether react-router#data runs |
| 118 | `REACT-ROUTER-009` | [app/routes/app/disputes/index.tsx:147](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/disputes/index.tsx#L147) | A condition decides whether react-router#data runs |
| 119 | `REACT-ROUTER-009` | [app/routes/app/open.tsx:30](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/open.tsx#L30) | A condition decides whether react-router#data runs |
| 120 | `REACT-ROUTER-009` | [app/routes/app/recovery/payments/detail.tsx:152](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/recovery/payments/detail.tsx#L152) | A condition decides whether react-router#data runs |
| 121 | `REACT-ROUTER-009` | [app/routes/app/settings/account.tsx:165](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/account.tsx#L165) | A condition decides whether react-router#data runs |
| 122 | `REACT-ROUTER-009` | [app/routes/app/settings/account.tsx:175](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/account.tsx#L175) | A condition decides whether react-router#data runs |
| 123 | `REACT-ROUTER-009` | [app/routes/app/settings/account.tsx:200](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/account.tsx#L200) | A condition decides whether react-router#data runs |
| 124 | `REACT-ROUTER-009` | [app/routes/app/settings/account.tsx:222](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/account.tsx#L222) | A condition decides whether react-router#data runs |
| 125 | `REACT-ROUTER-009` | [app/routes/app/settings/account.tsx:246](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/account.tsx#L246) | A condition decides whether react-router#data runs |
| 126 | `REACT-ROUTER-009` | [app/routes/app/settings/account.tsx:252](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/account.tsx#L252) | A condition decides whether react-router#data runs |
| 127 | `REACT-ROUTER-009` | [app/routes/app/settings/account.tsx:266](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/account.tsx#L266) | A condition decides whether react-router#data runs |
| 128 | `REACT-ROUTER-009` | [app/routes/app/settings/account.tsx:279](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/account.tsx#L279) | A condition decides whether react-router#data runs |
| 129 | `REACT-ROUTER-009` | [app/routes/app/settings/api-keys.tsx:98](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/api-keys.tsx#L98) | A condition decides whether react-router#data runs |
| 130 | `REACT-ROUTER-009` | [app/routes/app/settings/api-keys.tsx:104](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/api-keys.tsx#L104) | A condition decides whether react-router#data runs |
| 131 | `REACT-ROUTER-009` | [app/routes/app/settings/api-keys.tsx:114](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/api-keys.tsx#L114) | A condition decides whether react-router#data runs |
| 132 | `REACT-ROUTER-009` | [app/routes/app/settings/api-keys.tsx:124](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/api-keys.tsx#L124) | A condition decides whether react-router#data runs |
| 133 | `REACT-ROUTER-009` | [app/routes/app/settings/api-keys.tsx:134](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/api-keys.tsx#L134) | A condition decides whether react-router#data runs |
| 134 | `REACT-ROUTER-009` | [app/routes/app/settings/api-keys.tsx:141](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/api-keys.tsx#L141) | A condition decides whether react-router#data runs |
| 135 | `REACT-ROUTER-009` | [app/routes/app/settings/api-keys.tsx:150](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/api-keys.tsx#L150) | A condition decides whether react-router#data runs |
| 136 | `REACT-ROUTER-009` | [app/routes/app/settings/brand-voice.tsx:88](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/brand-voice.tsx#L88) | A condition decides whether react-router#data runs |
| 137 | `REACT-ROUTER-009` | [app/routes/app/settings/disputes.tsx:43](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/disputes.tsx#L43) | A condition decides whether react-router#data runs |
| 138 | `REACT-ROUTER-009` | [app/routes/app/settings/disputes.tsx:78](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/disputes.tsx#L78) | A condition decides whether react-router#data runs |
| 139 | `REACT-ROUTER-009` | [app/routes/app/settings/email.tsx:154](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/email.tsx#L154) | A condition decides whether react-router#data runs |
| 140 | `REACT-ROUTER-009` | [app/routes/app/settings/email.tsx:157](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/email.tsx#L157) | A condition decides whether react-router#data runs |
| 141 | `REACT-ROUTER-009` | [app/routes/app/settings/email.tsx:162](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/email.tsx#L162) | A condition decides whether react-router#data runs |
| 142 | `REACT-ROUTER-009` | [app/routes/app/settings/email.tsx:176](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/email.tsx#L176) | A condition decides whether react-router#data runs |
| 143 | `REACT-ROUTER-009` | [app/routes/app/settings/email.tsx:178](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/email.tsx#L178) | A condition decides whether react-router#data runs |
| 144 | `REACT-ROUTER-009` | [app/routes/app/settings/email.tsx:186](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/email.tsx#L186) | A condition decides whether react-router#data runs |
| 145 | `REACT-ROUTER-009` | [app/routes/app/settings/email.tsx:187](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/email.tsx#L187) | A condition decides whether react-router#data runs |
| 146 | `REACT-ROUTER-009` | [app/routes/app/settings/email.tsx:194](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/email.tsx#L194) | A condition decides whether react-router#data runs |
| 147 | `REACT-ROUTER-009` | [app/routes/app/settings/email.tsx:202](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/email.tsx#L202) | A condition decides whether react-router#data runs |
| 148 | `REACT-ROUTER-009` | [app/routes/app/settings/email.tsx:210](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/email.tsx#L210) | A condition decides whether react-router#data runs |
| 149 | `REACT-ROUTER-009` | [app/routes/app/settings/notifications.tsx:124](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/notifications.tsx#L124) | A condition decides whether react-router#data runs |
| 150 | `REACT-ROUTER-009` | [app/routes/app/settings/stripe.tsx:69](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/stripe.tsx#L69) | A condition decides whether react-router#data runs |
| 151 | `REACT-ROUTER-009` | [app/routes/app/settings/stripe.tsx:76](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/stripe.tsx#L76) | A condition decides whether react-router#data runs |
| 152 | `REACT-ROUTER-009` | [app/routes/app/settings/stripe.tsx:85](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/stripe.tsx#L85) | A condition decides whether react-router#data runs |
| 153 | `REACT-ROUTER-009` | [app/routes/app/settings/stripe.tsx:96](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/stripe.tsx#L96) | A condition decides whether react-router#data runs |
| 154 | `REACT-ROUTER-009` | [app/routes/app/settings/stripe.tsx:132](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/stripe.tsx#L132) | A condition decides whether react-router#data runs |
| 155 | `REACT-ROUTER-009` | [app/routes/app/settings/team.tsx:79](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/team.tsx#L79) | A condition decides whether react-router#data runs |
| 156 | `REACT-ROUTER-009` | [app/routes/app/settings/team.tsx:100](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/app/settings/team.tsx#L100) | A condition decides whether react-router#data runs |
| 157 | `REACT-ROUTER-009` | [app/routes/auth/invite.tsx:68](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/auth/invite.tsx#L68) | A condition decides whether react-router#data runs |
| 158 | `REACT-ROUTER-009` | [app/routes/oauth/authorize.tsx:93](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/oauth/authorize.tsx#L93) | A condition decides whether react-router#data runs |
| 159 | `REACT-ROUTER-009` | [app/routes/oauth/authorize.tsx:160](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/oauth/authorize.tsx#L160) | A condition decides whether react-router#data runs |
| 160 | `REACT-ROUTER-009` | [app/routes/oauth/authorize.tsx:174](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/oauth/authorize.tsx#L174) | A condition decides whether react-router#data runs |
| 161 | `REACT-ROUTER-009` | [app/routes/oauth/authorize.tsx:186](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/oauth/authorize.tsx#L186) | A condition decides whether react-router#data runs |
| 162 | `REACT-ROUTER-009` | [app/routes/oauth/authorize.tsx:204](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/oauth/authorize.tsx#L204) | A condition decides whether react-router#data runs |
| 163 | `REACT-ROUTER-009` | [app/routes/stripe-app/authorize.tsx:82](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/authorize.tsx#L82) | A condition decides whether react-router#data runs |
| 164 | `REACT-ROUTER-009` | [app/routes/stripe-app/authorize.tsx:87](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/authorize.tsx#L87) | A condition decides whether react-router#data runs |
| 165 | `REACT-ROUTER-009` | [app/routes/stripe-app/authorize.tsx:103](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/authorize.tsx#L103) | A condition decides whether react-router#data runs |
| 166 | `REACT-ROUTER-009` | [app/routes/stripe-app/authorize.tsx:117](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/authorize.tsx#L117) | A condition decides whether react-router#data runs |
| 167 | `REACT-ROUTER-009` | [app/routes/stripe-app/authorize.tsx:119](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/stripe-app/authorize.tsx#L119) | A condition decides whether react-router#data runs |
| 168 | `REACT-ROUTER-009` | [app/routes/utility/card-update.tsx:236](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/utility/card-update.tsx#L236) | A condition decides whether react-router#data runs |
| 169 | `REACT-ROUTER-009` | [app/routes/utility/card-update.tsx:250](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/routes/utility/card-update.tsx#L250) | A condition decides whether react-router#data runs |
| 170 | `REACT-ROUTER-014` | [app/components/header.tsx:64](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/components/header.tsx#L64) | Unresolved argument of react-router#useRouteLoaderData |
| 171 | `REACT-ROUTER-014` | [app/layouts/app-shell.tsx:403](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/layouts/app-shell.tsx#L403) | Unresolved argument of react-router#useRouteLoaderData |
| 172 | `REACT-ROUTER-014` | [app/lib/page-hydrates.ts:15](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/page-hydrates.ts#L15) | Unresolved argument of react-router#useRouteLoaderData |
| 173 | `STRIPE-002` | [app/lib/stripe/client.ts:7](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/stripe/client.ts#L7) | Unresolved argument of stripe#default |
| 174 | `STRIPE-011` | [app/lib/stripe/verified-event.ts:75](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/stripe/verified-event.ts#L75) | Unresolved argument of stripe#default |
| 175 | `STRIPE-012` | [app/lib/stripe/verified-event.ts:75](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/stripe/verified-event.ts#L75) | Unresolved argument of stripe#default |
| 176 | `STRIPE-013` | [app/lib/stripe/verified-event.ts:75](https://github.com/DrDustinEdwards/foxhound/blob/87c6f37dd6a6248baf32186fb547b7668443c153/app/lib/stripe/verified-event.ts#L75) | Unresolved argument of stripe#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 716 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 406 | 10 | 0 |
| `react-router` | 8.5.5 | 0 | 133 | 156 | 0 |
| `react` | 18.3.1, 19.3.1 | 0 | 112 | 0 | 15 |
| `stripe` | 23.4.0 | 0 | 8 | 4 | 1 |
| `better-auth` | 1.7.31 | 0 | 6 | 6 | 0 |
| `playwright` | 1.66.1 | 0 | 3 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.4 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1,386** | **176** | **16** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 4 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 2 | 2 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 4 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 64 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 13 | 6 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 1 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 315 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 7 | 1 | 0 |
| [`DRIZZLE-022`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/query-builders/insert.ts#L348-L366) | 0 | 2 | 1 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 61 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 6 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 28 | 0 | 9 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 6 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 18 | 50 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 97 | 103 | 0 |
| [`REACT-ROUTER-013`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L97-L209) | 0 | 6 | 0 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 5 | 3 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 4 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 49 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 151 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 154 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 335 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 25 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x).
- **No rule pack.** 45 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/passkey`, `@cloudflare/vite-plugin`, `@cloudflare/workers-oauth-provider`, `@drdustinedwards/site-helpers`, `@dustinedwards/d1-dump`, `@dustinedwards/devkit`, `@dustinedwards/site-api`, `@dustinedwards/site-runtime`, `@modelcontextprotocol/conformance`, `@modelcontextprotocol/server`, `@react-router/dev`, `@stripe/ui-extension-sdk`, `@types/better-sqlite3`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/sanitize-html`, `@vitest/coverage-v8`, `aws4fetch`, `better-sqlite3`, `capsomer`, `cf`, `drizzle-kit`, `enarratio`, `hast-util-to-mdast`, `hastscript`, `htmlparser2`, `knip`, `mdast-util-gfm`, `mdast-util-to-markdown`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `rehype-autolink-headings`, `rehype-slug`, `rehype-stringify`, `remark-directive`, `remark-gfm`, `remark-parse`, `remark-rehype`, `remark-smartypants`, `sanitize-html`, `typescript`, `unified`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DrDustinEdwards/foxhound.git
cd foxhound
git checkout 87c6f37dd6a6248baf32186fb547b7668443c153
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
