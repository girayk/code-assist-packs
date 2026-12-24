# govuk-one-login/di-account-management-frontend

The scan reported no problems. 162 of the 1,864 checks stayed open.

| | |
|---|---|
| Project | [govuk-one-login/di-account-management-frontend](https://github.com/govuk-one-login/di-account-management-frontend) |
| Commit | [`1374615`](https://github.com/govuk-one-login/di-account-management-frontend/tree/1374615fd1094da1f8e35d49fe99e71d4f2677bf) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 375 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,864 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 896 | The code follows the rule |
| Open | 162 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 806 | The rule does not concern this place or the installed version |
| **Total** | **1,864** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [govuk-one-login__di-account-management-frontend.csv](govuk-one-login__di-account-management-frontend.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 162 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **162** | |

<details>
<summary>All 162 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/app.ts:121](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/app.ts#L121) | Unresolved argument of express#default |
| 2 | `EXPRESS-005` | [src/app.ts:131](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/app.ts#L131) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [src/app.ts:139](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/app.ts#L139) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [src/app.ts:148](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/app.ts#L148) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [src/components/contact-govuk-one-login/tests/csp-scoping.test.ts:21](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/contact-govuk-one-login/tests/csp-scoping.test.ts#L21) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-010` | [src/app.ts:187](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/app.ts#L187) | Unresolved argument of express#default |
| 7 | `EXPRESS-011` | [src/app.ts:187](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/app.ts#L187) | Unresolved argument of express#default |
| 8 | `EXPRESS-022` | [src/components/activity-history/activity-history-routes.ts:8](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/activity-history/activity-history-routes.ts#L8) | Unresolved argument of express#Router |
| 9 | `EXPRESS-022` | [src/components/add-mfa-method-app/add-mfa-method-app-routes.ts:14](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/add-mfa-method-app/add-mfa-method-app-routes.ts#L14) | Unresolved argument of express#Router |
| 10 | `EXPRESS-022` | [src/components/add-mfa-method-app/add-mfa-method-app-routes.ts:21](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/add-mfa-method-app/add-mfa-method-app-routes.ts#L21) | Unresolved argument of express#Router |
| 11 | `EXPRESS-022` | [src/components/add-mfa-method-sms/add-mfa-method-sms-routes.ts:14](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/add-mfa-method-sms/add-mfa-method-sms-routes.ts#L14) | Unresolved argument of express#Router |
| 12 | `EXPRESS-022` | [src/components/add-mfa-method-sms/add-mfa-method-sms-routes.ts:29](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/add-mfa-method-sms/add-mfa-method-sms-routes.ts#L29) | Unresolved argument of express#Router |
| 13 | `EXPRESS-022` | [src/components/amc-callback/amc-callback-routes.ts:9](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/amc-callback/amc-callback-routes.ts#L9) | Unresolved argument of express#Router |
| 14 | `EXPRESS-022` | [src/components/change-authenticator-app/change-authenticator-app-routes.ts:12](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-authenticator-app/change-authenticator-app-routes.ts#L12) | Unresolved argument of express#Router |
| 15 | `EXPRESS-022` | [src/components/change-default-method/change-default-method-routes.ts:18](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-default-method/change-default-method-routes.ts#L18) | Unresolved argument of express#Router |
| 16 | `EXPRESS-022` | [src/components/change-default-method/change-default-method-routes.ts:26](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-default-method/change-default-method-routes.ts#L26) | Unresolved argument of express#Router |
| 17 | `EXPRESS-022` | [src/components/change-default-method/change-default-method-routes.ts:42](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-default-method/change-default-method-routes.ts#L42) | Unresolved argument of express#Router |
| 18 | `EXPRESS-022` | [src/components/change-email/change-email-routes.ts:10](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-email/change-email-routes.ts#L10) | Unresolved argument of express#Router |
| 19 | `EXPRESS-022` | [src/components/change-password/change-password-routes.ts:14](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-password/change-password-routes.ts#L14) | Unresolved argument of express#Router |
| 20 | `EXPRESS-022` | [src/components/change-phone-number/change-phone-number-routes.ts:13](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-phone-number/change-phone-number-routes.ts#L13) | Unresolved argument of express#Router |
| 21 | `EXPRESS-022` | [src/components/check-your-email/check-your-email-routes.ts:13](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/check-your-email/check-your-email-routes.ts#L13) | Unresolved argument of express#Router |
| 22 | `EXPRESS-022` | [src/components/check-your-phone/check-your-phone-routes.ts:14](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/check-your-phone/check-your-phone-routes.ts#L14) | Unresolved argument of express#Router |
| 23 | `EXPRESS-022` | [src/components/check-your-phone/check-your-phone-routes.ts:30](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/check-your-phone/check-your-phone-routes.ts#L30) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [src/components/choose-backup/choose-backup-routes.ts:14](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/choose-backup/choose-backup-routes.ts#L14) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [src/components/contact-govuk-one-login/contact-govuk-one-login-routes.ts:12](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/contact-govuk-one-login/contact-govuk-one-login-routes.ts#L12) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [src/components/contact-govuk-one-login/tests/csp-scoping.test.ts:23](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/contact-govuk-one-login/tests/csp-scoping.test.ts#L23) | Unresolved argument of express#default |
| 27 | `EXPRESS-022` | [src/components/contact-govuk-one-login/tests/csp-scoping.test.ts:24](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/contact-govuk-one-login/tests/csp-scoping.test.ts#L24) | Unresolved argument of express#default |
| 28 | `EXPRESS-022` | [src/components/create-new-passkey/create-new-passkey-routes.ts:9](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/create-new-passkey/create-new-passkey-routes.ts#L9) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [src/components/delete-account/delete-account-routes.ts:13](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/delete-account/delete-account-routes.ts#L13) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [src/components/delete-mfa-method/delete-mfa-method-routes.ts:13](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/delete-mfa-method/delete-mfa-method-routes.ts#L13) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [src/components/enter-password/enter-password-routes.ts:11](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/enter-password/enter-password-routes.ts#L11) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [src/components/error/error-routes.ts:7](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/error/error-routes.ts#L7) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [src/components/global-logout/global-logout-routes.ts:13](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/global-logout/global-logout-routes.ts#L13) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [src/components/global-logout/global-logout-routes.ts:25](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/global-logout/global-logout-routes.ts#L25) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [src/components/healthcheck/healthcheck-routes.ts:8](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/healthcheck/healthcheck-routes.ts#L8) | Unresolved argument of express#Router |
| 36 | `EXPRESS-022` | [src/components/jwks/jwks-routes.ts:7](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/jwks/jwks-routes.ts#L7) | Unresolved argument of express#Router |
| 37 | `EXPRESS-022` | [src/components/logout-redirect/logout-redirect-routes.ts:7](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/logout-redirect/logout-redirect-routes.ts#L7) | Unresolved argument of express#Router |
| 38 | `EXPRESS-022` | [src/components/no-uk-mobile-phone/no-uk-mobile-phone-routes.ts:11](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/no-uk-mobile-phone/no-uk-mobile-phone-routes.ts#L11) | Unresolved argument of express#Router |
| 39 | `EXPRESS-022` | [src/components/oidc-callback/call-back-routes.ts:7](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/oidc-callback/call-back-routes.ts#L7) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [src/components/permanently-suspended/permanently-suspended-routes.ts:7](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/permanently-suspended/permanently-suspended-routes.ts#L7) | Unresolved argument of express#Router |
| 41 | `EXPRESS-022` | [src/components/redirects/redirects-routes.ts:9](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/redirects/redirects-routes.ts#L9) | Unresolved argument of express#Router |
| 42 | `EXPRESS-022` | [src/components/redirects/redirects-routes.ts:15](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/redirects/redirects-routes.ts#L15) | Unresolved argument of express#Router |
| 43 | `EXPRESS-022` | [src/components/redirects/redirects-routes.ts:19](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/redirects/redirects-routes.ts#L19) | Unresolved argument of express#Router |
| 44 | `EXPRESS-022` | [src/components/remove-passkey/remove-passkey-routes.ts:13](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/remove-passkey/remove-passkey-routes.ts#L13) | Unresolved argument of express#Router |
| 45 | `EXPRESS-022` | [src/components/report-suspicious-activity/report-suspicious-activity-routes.ts:13](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/report-suspicious-activity/report-suspicious-activity-routes.ts#L13) | Unresolved argument of express#Router |
| 46 | `EXPRESS-022` | [src/components/report-suspicious-activity/report-suspicious-activity-routes.ts:27](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/report-suspicious-activity/report-suspicious-activity-routes.ts#L27) | Unresolved argument of express#Router |
| 47 | `EXPRESS-022` | [src/components/resend-email-code/resend-email-code-routes.ts:14](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/resend-email-code/resend-email-code-routes.ts#L14) | Unresolved argument of express#Router |
| 48 | `EXPRESS-022` | [src/components/resend-phone-code/resend-phone-code-routes.ts:13](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/resend-phone-code/resend-phone-code-routes.ts#L13) | Unresolved argument of express#Router |
| 49 | `EXPRESS-022` | [src/components/search-services/search-services-routes.ts:7](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/search-services/search-services-routes.ts#L7) | Unresolved argument of express#Router |
| 50 | `EXPRESS-022` | [src/components/security/security-routes.ts:8](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/security/security-routes.ts#L8) | Unresolved argument of express#Router |
| 51 | `EXPRESS-022` | [src/components/session-expired/session-expired-routes.ts:8](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/session-expired/session-expired-routes.ts#L8) | Unresolved argument of express#Router |
| 52 | `EXPRESS-022` | [src/components/sign-in-details/sign-in-details-routes.ts:9](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/sign-in-details/sign-in-details-routes.ts#L9) | Unresolved argument of express#Router |
| 53 | `EXPRESS-022` | [src/components/signed-out/signed-out-routes.ts:8](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/signed-out/signed-out-routes.ts#L8) | Unresolved argument of express#default.Router |
| 54 | `EXPRESS-022` | [src/components/start/start-routes.ts:7](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/start/start-routes.ts#L7) | Unresolved argument of express#Router |
| 55 | `EXPRESS-022` | [src/components/switch-backup-method/switch-backup-method-routes.ts:13](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/switch-backup-method/switch-backup-method-routes.ts#L13) | Unresolved argument of express#Router |
| 56 | `EXPRESS-022` | [src/components/temporarily-suspended/temporarily-suspended-routes.ts:7](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/temporarily-suspended/temporarily-suspended-routes.ts#L7) | Unresolved argument of express#Router |
| 57 | `EXPRESS-022` | [src/components/track-and-redirect/track-and-redirect-route.ts:10](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/track-and-redirect/track-and-redirect-route.ts#L10) | Unresolved argument of express#Router |
| 58 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:23](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L23) | Unresolved argument of express#Router |
| 59 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:29](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L29) | Unresolved argument of express#Router |
| 60 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:35](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L35) | Unresolved argument of express#Router |
| 61 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:41](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L41) | Unresolved argument of express#Router |
| 62 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:47](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L47) | Unresolved argument of express#Router |
| 63 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:52](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L52) | Unresolved argument of express#Router |
| 64 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:59](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L59) | Unresolved argument of express#Router |
| 65 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:66](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L66) | Unresolved argument of express#Router |
| 66 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:74](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L74) | Unresolved argument of express#Router |
| 67 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:82](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L82) | Unresolved argument of express#Router |
| 68 | `EXPRESS-022` | [src/components/update-confirmation/update-confirmation-routes.ts:89](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/update-confirmation/update-confirmation-routes.ts#L89) | Unresolved argument of express#Router |
| 69 | `EXPRESS-022` | [src/components/your-services/your-services-routes.ts:8](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/your-services/your-services-routes.ts#L8) | Unresolved argument of express#Router |
| 70 | `EXPRESS-022` | [src/utils/test/initiateAmcRedirect-integration.test.ts:62](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/test/initiateAmcRedirect-integration.test.ts#L62) | Unresolved argument of express#default |
| 71 | `EXPRESS-022` | [src/utils/test/initiateAmcRedirect-integration.test.ts:179](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/test/initiateAmcRedirect-integration.test.ts#L179) | Unresolved argument of express#default |
| 72 | `EXPRESS-022` | [src/utils/test/initiateAmcRedirect-integration.test.ts:211](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/test/initiateAmcRedirect-integration.test.ts#L211) | Unresolved argument of express#default |
| 73 | `SUPERTEST-007` | [src/components/activity-history/tests/activity-history-integration.test.ts:30](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/activity-history/tests/activity-history-integration.test.ts#L30) | Unresolved argument of supertest#default |
| 74 | `SUPERTEST-007` | [src/components/activity-history/tests/activity-history-integration.test.ts:56](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/activity-history/tests/activity-history-integration.test.ts#L56) | Unresolved argument of supertest#default |
| 75 | `SUPERTEST-007` | [src/components/activity-history/tests/activity-history-integration.test.ts:83](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/activity-history/tests/activity-history-integration.test.ts#L83) | Unresolved argument of supertest#default |
| 76 | `SUPERTEST-007` | [src/components/activity-history/tests/activity-history-integration.test.ts:114](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/activity-history/tests/activity-history-integration.test.ts#L114) | Unresolved argument of supertest#default |
| 77 | `SUPERTEST-007` | [src/components/activity-history/tests/activity-history-integration.test.ts:136](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/activity-history/tests/activity-history-integration.test.ts#L136) | Unresolved argument of supertest#default |
| 78 | `SUPERTEST-007` | [src/components/activity-history/tests/activity-history-integration.test.ts:157](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/activity-history/tests/activity-history-integration.test.ts#L157) | Unresolved argument of supertest#default |
| 79 | `SUPERTEST-007` | [src/components/activity-history/tests/activity-history-integration.test.ts:181](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/activity-history/tests/activity-history-integration.test.ts#L181) | Unresolved argument of supertest#default |
| 80 | `SUPERTEST-007` | [src/components/activity-history/tests/activity-history-integration.test.ts:203](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/activity-history/tests/activity-history-integration.test.ts#L203) | Unresolved argument of supertest#default |
| 81 | `SUPERTEST-007` | [src/components/activity-history/tests/activity-history-integration.test.ts:229](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/activity-history/tests/activity-history-integration.test.ts#L229) | Unresolved argument of supertest#default |
| 82 | `SUPERTEST-007` | [src/components/change-authenticator-app/tests/change-authenticator-app-integration.test.ts:22](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-authenticator-app/tests/change-authenticator-app-integration.test.ts#L22) | Unresolved argument of supertest#default |
| 83 | `SUPERTEST-007` | [src/components/change-authenticator-app/tests/change-authenticator-app-integration.test.ts:43](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-authenticator-app/tests/change-authenticator-app-integration.test.ts#L43) | Unresolved argument of supertest#default |
| 84 | `SUPERTEST-007` | [src/components/change-email/tests/change-email-integration.test.ts:76](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-email/tests/change-email-integration.test.ts#L76) | Unresolved argument of supertest#default |
| 85 | `SUPERTEST-007` | [src/components/change-email/tests/change-email-integration.test.ts:96](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-email/tests/change-email-integration.test.ts#L96) | Unresolved argument of supertest#default |
| 86 | `SUPERTEST-007` | [src/components/change-password/tests/change-password-integration.test.ts:78](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-password/tests/change-password-integration.test.ts#L78) | Unresolved argument of supertest#default |
| 87 | `SUPERTEST-007` | [src/components/change-password/tests/change-password-integration.test.ts:93](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-password/tests/change-password-integration.test.ts#L93) | Unresolved argument of supertest#default |
| 88 | `SUPERTEST-007` | [src/components/change-phone-number/tests/change-phone-number-integration.test.ts:85](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-phone-number/tests/change-phone-number-integration.test.ts#L85) | Unresolved argument of supertest#default |
| 89 | `SUPERTEST-007` | [src/components/change-phone-number/tests/change-phone-number-integration.test.ts:104](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-phone-number/tests/change-phone-number-integration.test.ts#L104) | Unresolved argument of supertest#default |
| 90 | `SUPERTEST-007` | [src/components/change-phone-number/tests/change-phone-number-integration.test.ts:452](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/change-phone-number/tests/change-phone-number-integration.test.ts#L452) | Unresolved argument of supertest#default |
| 91 | `SUPERTEST-007` | [src/components/check-your-email/tests/check-your-email-integration.test.ts:117](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/check-your-email/tests/check-your-email-integration.test.ts#L117) | Unresolved argument of supertest#default |
| 92 | `SUPERTEST-007` | [src/components/check-your-email/tests/check-your-email-integration.test.ts:133](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/check-your-email/tests/check-your-email-integration.test.ts#L133) | Unresolved argument of supertest#default |
| 93 | `SUPERTEST-007` | [src/components/check-your-phone/tests/check-your-phone-integration.test.ts:93](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/check-your-phone/tests/check-your-phone-integration.test.ts#L93) | Unresolved argument of supertest#default |
| 94 | `SUPERTEST-007` | [src/components/check-your-phone/tests/check-your-phone-integration.test.ts:111](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/check-your-phone/tests/check-your-phone-integration.test.ts#L111) | Unresolved argument of supertest#default |
| 95 | `SUPERTEST-007` | [src/components/check-your-phone/tests/check-your-phone-integration.test.ts:210](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/check-your-phone/tests/check-your-phone-integration.test.ts#L210) | Unresolved argument of supertest#default |
| 96 | `SUPERTEST-007` | [src/components/contact-govuk-one-login/tests/csp-scoping.test.ts:34](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/contact-govuk-one-login/tests/csp-scoping.test.ts#L34) | Unresolved argument of supertest#default |
| 97 | `SUPERTEST-007` | [src/components/contact-govuk-one-login/tests/csp-scoping.test.ts:42](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/contact-govuk-one-login/tests/csp-scoping.test.ts#L42) | Unresolved argument of supertest#default |
| 98 | `SUPERTEST-007` | [src/components/contact-govuk-one-login/tests/csp-scoping.test.ts:49](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/contact-govuk-one-login/tests/csp-scoping.test.ts#L49) | Unresolved argument of supertest#default |
| 99 | `SUPERTEST-007` | [src/components/contact-govuk-one-login/tests/csp-scoping.test.ts:56](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/contact-govuk-one-login/tests/csp-scoping.test.ts#L56) | Unresolved argument of supertest#default |
| 100 | `SUPERTEST-007` | [src/components/contact-govuk-one-login/tests/csp-scoping.test.ts:66](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/contact-govuk-one-login/tests/csp-scoping.test.ts#L66) | Unresolved argument of supertest#default |
| 101 | `SUPERTEST-007` | [src/components/delete-account/tests/delete-account-integration.test.ts:130](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/delete-account/tests/delete-account-integration.test.ts#L130) | Unresolved argument of supertest#default |
| 102 | `SUPERTEST-007` | [src/components/delete-account/tests/delete-account-integration.test.ts:154](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/delete-account/tests/delete-account-integration.test.ts#L154) | Unresolved argument of supertest#default |
| 103 | `SUPERTEST-007` | [src/components/delete-account/tests/delete-account-integration.test.ts:163](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/delete-account/tests/delete-account-integration.test.ts#L163) | Unresolved argument of supertest#default |
| 104 | `SUPERTEST-007` | [src/components/delete-account/tests/delete-account-integration.test.ts:176](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/delete-account/tests/delete-account-integration.test.ts#L176) | Unresolved argument of supertest#default |
| 105 | `SUPERTEST-007` | [src/components/delete-account/tests/delete-account-integration.test.ts:190](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/delete-account/tests/delete-account-integration.test.ts#L190) | Unresolved argument of supertest#default |
| 106 | `SUPERTEST-007` | [src/components/enter-password/tests/enter-password-integration.test.ts:32](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/enter-password/tests/enter-password-integration.test.ts#L32) | Unresolved argument of supertest#default |
| 107 | `SUPERTEST-007` | [src/components/enter-password/tests/enter-password-integration.test.ts:120](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/enter-password/tests/enter-password-integration.test.ts#L120) | Unresolved argument of supertest#default |
| 108 | `SUPERTEST-007` | [src/components/enter-password/tests/enter-password-integration.test.ts:138](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/enter-password/tests/enter-password-integration.test.ts#L138) | Unresolved argument of supertest#default |
| 109 | `SUPERTEST-007` | [src/components/enter-password/tests/enter-password-integration.test.ts:173](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/enter-password/tests/enter-password-integration.test.ts#L173) | Unresolved argument of supertest#default |
| 110 | `SUPERTEST-007` | [src/components/healthcheck/tests/healthcheck-integration.test.ts:23](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/healthcheck/tests/healthcheck-integration.test.ts#L23) | Unresolved argument of supertest#default |
| 111 | `SUPERTEST-007` | [src/components/jwks/tests/jwks-integration.test.ts:28](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/jwks/tests/jwks-integration.test.ts#L28) | Unresolved argument of supertest#default |
| 112 | `SUPERTEST-007` | [src/components/jwks/tests/jwks-integration.test.ts:40](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/jwks/tests/jwks-integration.test.ts#L40) | Unresolved argument of supertest#default |
| 113 | `SUPERTEST-007` | [src/components/jwks/tests/jwks-integration.test.ts:62](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/jwks/tests/jwks-integration.test.ts#L62) | Unresolved argument of supertest#default |
| 114 | `SUPERTEST-007` | [src/components/jwks/tests/jwks-integration.test.ts:69](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/jwks/tests/jwks-integration.test.ts#L69) | Unresolved argument of supertest#default |
| 115 | `SUPERTEST-007` | [src/components/redirects/tests/redirects-integration.test.ts:24](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/redirects/tests/redirects-integration.test.ts#L24) | Unresolved argument of supertest#default |
| 116 | `SUPERTEST-007` | [src/components/redirects/tests/redirects-integration.test.ts:34](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/redirects/tests/redirects-integration.test.ts#L34) | Unresolved argument of supertest#default |
| 117 | `SUPERTEST-007` | [src/components/resend-email-code/tests/resend-email-code-integration.test.ts:77](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/resend-email-code/tests/resend-email-code-integration.test.ts#L77) | Unresolved argument of supertest#default |
| 118 | `SUPERTEST-007` | [src/components/resend-email-code/tests/resend-email-code-integration.test.ts:96](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/resend-email-code/tests/resend-email-code-integration.test.ts#L96) | Unresolved argument of supertest#default |
| 119 | `SUPERTEST-007` | [src/components/resend-phone-code/tests/resend-phone-code-integration.test.ts:90](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/resend-phone-code/tests/resend-phone-code-integration.test.ts#L90) | Unresolved argument of supertest#default |
| 120 | `SUPERTEST-007` | [src/components/resend-phone-code/tests/resend-phone-code-integration.test.ts:109](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/resend-phone-code/tests/resend-phone-code-integration.test.ts#L109) | Unresolved argument of supertest#default |
| 121 | `SUPERTEST-007` | [src/components/security/tests/security-integration.test.ts:38](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/security/tests/security-integration.test.ts#L38) | Unresolved argument of supertest#default |
| 122 | `SUPERTEST-007` | [src/components/security/tests/security-integration.test.ts:44](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/security/tests/security-integration.test.ts#L44) | Unresolved argument of supertest#default |
| 123 | `SUPERTEST-007` | [src/components/security/tests/security-integration.test.ts:55](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/security/tests/security-integration.test.ts#L55) | Unresolved argument of supertest#default |
| 124 | `SUPERTEST-007` | [src/components/security/tests/security-integration.test.ts:66](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/security/tests/security-integration.test.ts#L66) | Unresolved argument of supertest#default |
| 125 | `SUPERTEST-007` | [src/components/security/tests/security-integration.test.ts:77](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/security/tests/security-integration.test.ts#L77) | Unresolved argument of supertest#default |
| 126 | `SUPERTEST-007` | [src/components/sign-in-details/tests/sign-in-details-integration.test.ts:40](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/sign-in-details/tests/sign-in-details-integration.test.ts#L40) | Unresolved argument of supertest#default |
| 127 | `SUPERTEST-007` | [src/components/sign-in-details/tests/sign-in-details-integration.test.ts:47](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/sign-in-details/tests/sign-in-details-integration.test.ts#L47) | Unresolved argument of supertest#default |
| 128 | `SUPERTEST-007` | [src/components/sign-in-details/tests/sign-in-details-integration.test.ts:69](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/sign-in-details/tests/sign-in-details-integration.test.ts#L69) | Unresolved argument of supertest#default |
| 129 | `SUPERTEST-007` | [src/components/sign-in-details/tests/sign-in-details-integration.test.ts:80](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/sign-in-details/tests/sign-in-details-integration.test.ts#L80) | Unresolved argument of supertest#default |
| 130 | `SUPERTEST-007` | [src/components/track-and-redirect/tests/tract-and-redirect-route.test.ts:23](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/track-and-redirect/tests/tract-and-redirect-route.test.ts#L23) | Unresolved argument of supertest#default |
| 131 | `SUPERTEST-007` | [src/components/track-and-redirect/tests/tract-and-redirect-route.test.ts:52](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/track-and-redirect/tests/tract-and-redirect-route.test.ts#L52) | Unresolved argument of supertest#default |
| 132 | `SUPERTEST-007` | [src/components/your-services/tests/your-services-integration.test.ts:30](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/your-services/tests/your-services-integration.test.ts#L30) | Unresolved argument of supertest#default |
| 133 | `SUPERTEST-007` | [src/components/your-services/tests/your-services-integration.test.ts:41](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/your-services/tests/your-services-integration.test.ts#L41) | Unresolved argument of supertest#default |
| 134 | `SUPERTEST-007` | [src/components/your-services/tests/your-services-integration.test.ts:55](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/your-services/tests/your-services-integration.test.ts#L55) | Unresolved argument of supertest#default |
| 135 | `SUPERTEST-007` | [src/components/your-services/tests/your-services-integration.test.ts:72](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/your-services/tests/your-services-integration.test.ts#L72) | Unresolved argument of supertest#default |
| 136 | `SUPERTEST-007` | [src/components/your-services/tests/your-services-integration.test.ts:101](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/your-services/tests/your-services-integration.test.ts#L101) | Unresolved argument of supertest#default |
| 137 | `SUPERTEST-007` | [src/components/your-services/tests/your-services-integration.test.ts:124](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/your-services/tests/your-services-integration.test.ts#L124) | Unresolved argument of supertest#default |
| 138 | `SUPERTEST-007` | [src/components/your-services/tests/your-services-integration.test.ts:163](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/your-services/tests/your-services-integration.test.ts#L163) | Unresolved argument of supertest#default |
| 139 | `SUPERTEST-007` | [src/components/your-services/tests/your-services-integration.test.ts:203](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/components/your-services/tests/your-services-integration.test.ts#L203) | Unresolved argument of supertest#default |
| 140 | `SUPERTEST-007` | [src/utils/test/initiateAmcRedirect-integration.test.ts:97](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/test/initiateAmcRedirect-integration.test.ts#L97) | Unresolved argument of supertest#default |
| 141 | `SUPERTEST-007` | [src/utils/test/initiateAmcRedirect-integration.test.ts:118](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/test/initiateAmcRedirect-integration.test.ts#L118) | Unresolved argument of supertest#default |
| 142 | `SUPERTEST-007` | [src/utils/test/initiateAmcRedirect-integration.test.ts:146](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/test/initiateAmcRedirect-integration.test.ts#L146) | Unresolved argument of supertest#default |
| 143 | `SUPERTEST-007` | [src/utils/test/initiateAmcRedirect-integration.test.ts:184](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/test/initiateAmcRedirect-integration.test.ts#L184) | Unresolved argument of supertest#default |
| 144 | `SUPERTEST-007` | [src/utils/test/initiateAmcRedirect-integration.test.ts:216](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/test/initiateAmcRedirect-integration.test.ts#L216) | Unresolved argument of supertest#default |
| 145 | `VALIBOT-006` | [integration-tests/env.ts:33](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/integration-tests/env.ts#L33) | Cannot verify valibot#parse ~run |
| 146 | `VALIBOT-006` | [src/utils/passkeysConvenienceMetadata/index.ts:50](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/passkeysConvenienceMetadata/index.ts#L50) | Cannot verify valibot#safeParseAsync ~run |
| 147 | `VALIBOT-007` | [integration-tests/env.ts:4](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/integration-tests/env.ts#L4) | Cannot verify valibot#pipe ~run |
| 148 | `VALIBOT-007` | [src/utils/passkeysConvenienceMetadata/index.ts:16](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/passkeysConvenienceMetadata/index.ts#L16) | Cannot verify valibot#pipe ~run |
| 149 | `VALIBOT-007` | [src/utils/passkeysConvenienceMetadata/index.ts:17](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/passkeysConvenienceMetadata/index.ts#L17) | Cannot verify valibot#pipe ~run |
| 150 | `VALIBOT-008` | [integration-tests/env.ts:4](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/integration-tests/env.ts#L4) | Unresolved argument of valibot#pipe |
| 151 | `VALIBOT-008` | [src/utils/passkeysConvenienceMetadata/index.ts:16](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/passkeysConvenienceMetadata/index.ts#L16) | Unresolved argument of valibot#pipe |
| 152 | `VALIBOT-008` | [src/utils/passkeysConvenienceMetadata/index.ts:17](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/passkeysConvenienceMetadata/index.ts#L17) | Unresolved argument of valibot#pipe |
| 153 | `VALIBOT-009` | [src/utils/passkeysConvenienceMetadata/index.ts:16](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/passkeysConvenienceMetadata/index.ts#L16) | Unresolved argument of valibot#regex |
| 154 | `VALIBOT-009` | [src/utils/passkeysConvenienceMetadata/index.ts:17](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/passkeysConvenienceMetadata/index.ts#L17) | Unresolved argument of valibot#regex |
| 155 | `VALIBOT-015` | [integration-tests/env.ts:13](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/integration-tests/env.ts#L13) | Cannot verify valibot#optional ~run |
| 156 | `VALIBOT-015` | [integration-tests/env.ts:29](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/integration-tests/env.ts#L29) | Cannot verify valibot#optional ~run |
| 157 | `VALIBOT-015` | [integration-tests/env.ts:30](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/integration-tests/env.ts#L30) | Cannot verify valibot#optional ~run |
| 158 | `VALIBOT-015` | [src/utils/passkeysConvenienceMetadata/index.ts:11](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/passkeysConvenienceMetadata/index.ts#L11) | Cannot verify valibot#recordAsync ~run |
| 159 | `VALIBOT-015` | [src/utils/passkeysConvenienceMetadata/index.ts:16](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/passkeysConvenienceMetadata/index.ts#L16) | Cannot verify valibot#nullish ~run |
| 160 | `VALIBOT-015` | [src/utils/passkeysConvenienceMetadata/index.ts:17](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/src/utils/passkeysConvenienceMetadata/index.ts#L17) | Cannot verify valibot#nullish ~run |
| 161 | `VALIBOT-017` | [integration-tests/env.ts:14](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/integration-tests/env.ts#L14) | Cannot verify valibot#fallback ~run |
| 162 | `VALIBOT-017` | [integration-tests/env.ts:25](https://github.com/govuk-one-login/di-account-management-frontend/blob/1374615fd1094da1f8e35d49fe99e71d4f2677bf/integration-tests/env.ts#L25) | Cannot verify valibot#fallback ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `supertest` | 7.3.2 | 0 | 777 | 72 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 719 |
| `express` | 5.3.0 | 0 | 106 | 72 | 2 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 56 |
| `jose` | 5.10.0 | 0 | 0 | 0 | 25 |
| `valibot` | 1.6.0 | 0 | 7 | 18 | 0 |
| `pino` | 10.4.0 | 0 | 3 | 0 | 4 |
| `i18next` | 27.2.11 | 0 | 3 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **896** | **162** | **806** |

<details>
<summary>Results by rule (60 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 3 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 76 | 5 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 1 | 0 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 1 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 2 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 23 | 65 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 4 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 4 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 4 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 4 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 4 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 4 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 4 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 4 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 4 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 4 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 4 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 4 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 4 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 4 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 2 | 0 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 0 | 1 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 0 | 1 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 0 | 1 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 0 | 1 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 0 | 0 | 1 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 0 | 1 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 0 | 6 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 0 | 0 | 6 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 0 | 0 | 6 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 127 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 443 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 55 | 72 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 152 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 3 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 3 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 2 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 2 | 0 | 0 |
| [`VALIBOT-014`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parseAsync.ts#L21-L38) | 0 | 1 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 6 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 2 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 353 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 277 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 2 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 81 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 6 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x), `jose` 5.10.0 (rules cover 6.x), `vitest` 4.1.12 (rules cover 5.x).
- **No matching code.** The rules for `cookie-parser` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 74 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-crypto/client-node`, `@aws-lambda-powertools/metrics`, `@aws-sdk/client-dynamodb`, `@aws-sdk/client-kms`, `@aws-sdk/client-sns`, `@aws-sdk/client-sqs`, `@aws-sdk/lib-dynamodb`, `@aws-sdk/util-dynamodb`, `@axe-core/playwright`, `@eslint/compat`, `@eslint/js`, `@govuk-one-login/frontend-analytics`, `@govuk-one-login/frontend-device-intelligence`, `@govuk-one-login/frontend-ui`, `@govuk-one-login/frontend-vital-signs`, `@playwright/test`, `@simplewebauthn/browser`, `@stryker-mutator/core`, `@stryker-mutator/vitest-runner`, `@types/cookie-parser`, `@types/csurf`, `@types/express`, `@types/express-session`, `@types/jsdom`, `@types/node`, `@types/nunjucks`, `@types/overload-protection`, `@types/qrcode`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/coverage-v8`, `base64url`, `body-parser`, `cheerio`, `concurrently`, `csrf-sync`, `di-account-management-rp-registry`, `dompurify`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-playwright`, `eslint-plugin-prettier`, `eslint-plugin-vitest`, `express-session`, `express-validator`, `flexsearch`, `globals`, `govuk-frontend`, `i18next-fs-backend`, `i18next-http-middleware`, `jsdom`, `libphonenumber-js`, `nock`, `nodemon`, `npm-run-all`, `nunjucks`, `obscenity`, `openid-client`, `otplib`, `overload-protection`, `pino-http`, `pino-pretty`, `playwright-bdd`, `prettier`, `qrcode`, `sass`, `tsx`, `typescript`, `typescript-eslint`, `uglify-js`, `xss`, `xstate`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/govuk-one-login/di-account-management-frontend.git
cd di-account-management-frontend
git checkout 1374615fd1094da1f8e35d49fe99e71d4f2677bf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
