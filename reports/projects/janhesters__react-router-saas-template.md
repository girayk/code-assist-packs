# janhesters/react-router-saas-template

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [janhesters/react-router-saas-template](https://github.com/janhesters/react-router-saas-template) |
| Commit | [`7876f19`](https://github.com/janhesters/react-router-saas-template/tree/7876f19763225e1fc1ba4216bcbcdcfedf21fee0) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 487 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 835 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 747 | The code follows the rule |
| Open | 80 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **835** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [janhesters__react-router-saas-template.csv](janhesters__react-router-saas-template.csv).

## Findings

### 1. Warning: `REACT-I18NEXT-004`, 2 places

| | |
|---|---|
| Rule | `REACT-I18NEXT-004` ([source](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534)) |
| Severity | Warning |
| Library | `react-i18next` 18.0.3 |
| Review | Confirmed by reading the code |

**Problem.** Trans decodes HTML entities in its output (text and attribute values) unconditionally since 18.0.0, so the shouldUnescape prop is ignored. In development, and only when i18next runs with debug: true, the component logs DEPRECATED_OPTION once per instance: 'Trans: shouldUnescape is ignored, Trans always decodes HTML entities now.'.

**Fix.** Remove shouldUnescape from the Trans props; entities in the translation and in escaped values are already decoded, and interpolated values render as text, never as markup.

<details>
<summary>All 2 places</summary>

- [app/features/user-accounts/settings/account/danger-zone.tsx:102](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-accounts/settings/account/danger-zone.tsx#L102)
- [app/features/user-accounts/settings/account/danger-zone.tsx:195](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-accounts/settings/account/danger-zone.tsx#L195)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 44 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 36 | It is added in a way that the source does not show completely. |
| **Total** | **80** | |

<details>
<summary>All 80 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [app/utils/storage.server.ts:24](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/storage.server.ts#L24) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [app/utils/storage.server.ts:106](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/storage.server.ts#L106) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 3 | `AWS-S3-005` | [app/utils/storage.server.ts:24](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/storage.server.ts#L24) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 4 | `AWS-S3-005` | [app/utils/storage.server.ts:106](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/storage.server.ts#L106) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 5 | `DATEFNS-008` | [app/features/billing/billing-sidebar-card.tsx:69](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/billing/billing-sidebar-card.tsx#L69) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [app/features/billing/billing-sidebar-card.tsx:74](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/billing/billing-sidebar-card.tsx#L74) | A condition decides whether date-fns#format runs |
| 7 | `DATEFNS-010` | [app/features/organizations/organizations-factories.server.ts:36](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/organizations/organizations-factories.server.ts#L36) | Unresolved argument of date-fns#addDays |
| 8 | `DATEFNS-010` | [app/features/organizations/organizations-factories.server.ts:62](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/organizations/organizations-factories.server.ts#L62) | Unresolved argument of date-fns#addDays |
| 9 | `DATEFNS-010` | [app/features/organizations/organizations-factories.server.ts:128](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/organizations/organizations-factories.server.ts#L128) | Unresolved argument of date-fns#addDays |
| 10 | `PRISMA-011` | [app/utils/database.server.ts:99](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L99) | A condition decides whether @prisma/client#PrismaClient runs |
| 11 | `PRISMA-011` | [app/utils/database.server.ts:104](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L104) | A condition decides whether @prisma/client#PrismaClient runs |
| 12 | `PRISMA-012` | [app/utils/database.server.ts:99](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L99) | A condition decides whether @prisma/client#PrismaClient runs |
| 13 | `PRISMA-012` | [app/utils/database.server.ts:104](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L104) | A condition decides whether @prisma/client#PrismaClient runs |
| 14 | `PRISMA-015` | [app/utils/database.server.ts:99](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L99) | A condition decides whether @prisma/client#PrismaClient runs |
| 15 | `PRISMA-015` | [app/utils/database.server.ts:104](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L104) | A condition decides whether @prisma/client#PrismaClient runs |
| 16 | `PRISMA-016` | [app/utils/database.server.ts:99](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L99) | A condition decides whether @prisma/client#PrismaClient runs |
| 17 | `PRISMA-016` | [app/utils/database.server.ts:104](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L104) | A condition decides whether @prisma/client#PrismaClient runs |
| 18 | `PRISMA-017` | [app/utils/database.server.ts:99](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L99) | A condition decides whether @prisma/client#PrismaClient runs |
| 19 | `PRISMA-017` | [app/utils/database.server.ts:104](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L104) | A condition decides whether @prisma/client#PrismaClient runs |
| 20 | `PRISMA-018` | [app/utils/database.server.ts:99](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L99) | A condition decides whether @prisma/client#PrismaClient runs |
| 21 | `PRISMA-018` | [app/utils/database.server.ts:104](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L104) | A condition decides whether @prisma/client#PrismaClient runs |
| 22 | `PRISMA-019` | [app/utils/database.server.ts:99](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L99) | A condition decides whether @prisma/client#PrismaClient runs |
| 23 | `PRISMA-019` | [app/utils/database.server.ts:104](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/database.server.ts#L104) | A condition decides whether @prisma/client#PrismaClient runs |
| 24 | `REACT-I18NEXT-001` | [app/entry.client.tsx:24](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/entry.client.tsx#L24) | Cannot verify react-i18next#I18nextProvider i18n |
| 25 | `REACT-I18NEXT-001` | [app/entry.server.tsx:83](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/entry.server.tsx#L83) | Cannot verify react-i18next#I18nextProvider i18n |
| 26 | `REACT-I18NEXT-001` | [app/test/react-test-utils.tsx:22](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/test/react-test-utils.tsx#L22) | Cannot verify react-i18next#I18nextProvider i18n |
| 27 | `REACT-ROUTER-008` | [app/features/billing/billing-action.server.ts:102](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/billing/billing-action.server.ts#L102) | Unresolved argument of react-router#redirect |
| 28 | `REACT-ROUTER-008` | [app/features/billing/billing-action.server.ts:166](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/billing/billing-action.server.ts#L166) | Unresolved argument of react-router#redirect |
| 29 | `REACT-ROUTER-008` | [app/features/billing/billing-action.server.ts:236](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/billing/billing-action.server.ts#L236) | Unresolved argument of react-router#redirect |
| 30 | `REACT-ROUTER-008` | [app/features/billing/billing-action.server.ts:278](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/billing/billing-action.server.ts#L278) | Unresolved argument of react-router#redirect |
| 31 | `REACT-ROUTER-008` | [app/features/onboarding/onboarding-helpers.server.ts:72](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/onboarding/onboarding-helpers.server.ts#L72) | A condition decides whether react-router#redirect runs |
| 32 | `REACT-ROUTER-008` | [app/features/onboarding/onboarding-helpers.server.ts:79](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/onboarding/onboarding-helpers.server.ts#L79) | Unresolved argument of react-router#redirect |
| 33 | `REACT-ROUTER-008` | [app/features/onboarding/onboarding-helpers.server.ts:102](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/onboarding/onboarding-helpers.server.ts#L102) | Unresolved argument of react-router#redirect |
| 34 | `REACT-ROUTER-008` | [app/features/onboarding/onboarding-helpers.server.ts:110](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/onboarding/onboarding-helpers.server.ts#L110) | Unresolved argument of react-router#redirect |
| 35 | `REACT-ROUTER-008` | [app/features/onboarding/onboarding-helpers.server.ts:160](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/onboarding/onboarding-helpers.server.ts#L160) | Unresolved argument of react-router#redirect |
| 36 | `REACT-ROUTER-008` | [app/features/onboarding/organization/onboarding-organization-action.server.ts:56](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/onboarding/organization/onboarding-organization-action.server.ts#L56) | Unresolved argument of react-router#redirect |
| 37 | `REACT-ROUTER-008` | [app/features/onboarding/user-account/onboarding-user-account-action.server.ts:133](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/onboarding/user-account/onboarding-user-account-action.server.ts#L133) | A condition decides whether react-router#redirect runs |
| 38 | `REACT-ROUTER-008` | [app/features/onboarding/user-account/onboarding-user-account-action.server.ts:139](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/onboarding/user-account/onboarding-user-account-action.server.ts#L139) | A condition decides whether react-router#redirect runs |
| 39 | `REACT-ROUTER-008` | [app/features/onboarding/user-account/onboarding-user-account-action.server.ts:142](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/onboarding/user-account/onboarding-user-account-action.server.ts#L142) | Unresolved argument of react-router#redirect |
| 40 | `REACT-ROUTER-008` | [app/features/organizations/create-organization/create-organization-action.server.ts:54](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/organizations/create-organization/create-organization-action.server.ts#L54) | Unresolved argument of react-router#redirect |
| 41 | `REACT-ROUTER-008` | [app/features/organizations/layout/sidebar-layout-action.server.ts:71](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/organizations/layout/sidebar-layout-action.server.ts#L71) | Unresolved argument of react-router#redirect |
| 42 | `REACT-ROUTER-008` | [app/features/organizations/layout/sidebar-layout-action.server.ts:148](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/organizations/layout/sidebar-layout-action.server.ts#L148) | Unresolved argument of react-router#redirect |
| 43 | `REACT-ROUTER-008` | [app/features/organizations/settings/general/general-organization-settings-action.server.ts:203](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/organizations/settings/general/general-organization-settings-action.server.ts#L203) | Unresolved argument of react-router#redirect |
| 44 | `REACT-ROUTER-008` | [app/features/user-accounts/settings/account/account-settings-action.server.ts:167](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-accounts/settings/account/account-settings-action.server.ts#L167) | Unresolved argument of react-router#redirect |
| 45 | `REACT-ROUTER-008` | [app/features/user-authentication/login/login-action.server.ts:95](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-authentication/login/login-action.server.ts#L95) | Unresolved argument of react-router#redirect |
| 46 | `REACT-ROUTER-008` | [app/features/user-authentication/registration/register-action.server.ts:144](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-authentication/registration/register-action.server.ts#L144) | Unresolved argument of react-router#redirect |
| 47 | `REACT-ROUTER-008` | [app/features/user-authentication/user-authentication-helpers.server.ts:16](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-authentication/user-authentication-helpers.server.ts#L16) | Unresolved argument of react-router#redirect |
| 48 | `REACT-ROUTER-008` | [app/features/user-authentication/user-authentication-middleware.server.ts:27](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-authentication/user-authentication-middleware.server.ts#L27) | A condition decides whether react-router#redirect runs |
| 49 | `REACT-ROUTER-008` | [app/features/user-authentication/user-authentication-middleware.server.ts:58](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-authentication/user-authentication-middleware.server.ts#L58) | A condition decides whether react-router#redirect runs |
| 50 | `REACT-ROUTER-008` | [app/routes/\_authenticated-routes+/onboarding+/\_index.tsx:4](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_authenticated-routes%2B/onboarding%2B/_index.tsx#L4) | Unresolved argument of react-router#redirect |
| 51 | `REACT-ROUTER-008` | [app/routes/\_authenticated-routes+/organizations\_+/$organizationSlug+/\_sidebar-layout.tsx:52](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_authenticated-routes%2B/organizations_%2B/%24organizationSlug%2B/_sidebar-layout.tsx#L52) | A condition decides whether react-router#redirect runs |
| 52 | `REACT-ROUTER-008` | [app/routes/\_authenticated-routes+/organizations\_+/$organizationSlug+/settings+/\_index.tsx:13](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_authenticated-routes%2B/organizations_%2B/%24organizationSlug%2B/settings%2B/_index.tsx#L13) | Unresolved argument of react-router#redirect |
| 53 | `REACT-ROUTER-008` | [app/routes/\_authenticated-routes+/organizations\_+/\_index.tsx:31](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_authenticated-routes%2B/organizations_%2B/_index.tsx#L31) | A condition decides whether react-router#redirect runs |
| 54 | `REACT-ROUTER-008` | [app/routes/\_user-authentication+/\_anonymous-routes+/auth.callback.ts:93](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_user-authentication%2B/_anonymous-routes%2B/auth.callback.ts#L93) | A condition decides whether react-router#redirect runs |
| 55 | `REACT-ROUTER-008` | [app/routes/\_user-authentication+/\_anonymous-routes+/auth.callback.ts:133](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_user-authentication%2B/_anonymous-routes%2B/auth.callback.ts#L133) | A condition decides whether react-router#redirect runs |
| 56 | `REACT-ROUTER-008` | [app/routes/\_user-authentication+/\_anonymous-routes+/auth.callback.ts:213](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_user-authentication%2B/_anonymous-routes%2B/auth.callback.ts#L213) | A condition decides whether react-router#redirect runs |
| 57 | `REACT-ROUTER-008` | [app/routes/\_user-authentication+/\_anonymous-routes+/auth.callback.ts:233](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_user-authentication%2B/_anonymous-routes%2B/auth.callback.ts#L233) | A condition decides whether react-router#redirect runs |
| 58 | `REACT-ROUTER-008` | [app/routes/\_user-authentication+/\_anonymous-routes+/auth.callback.ts:277](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_user-authentication%2B/_anonymous-routes%2B/auth.callback.ts#L277) | Unresolved argument of react-router#redirect |
| 59 | `REACT-ROUTER-008` | [app/routes/\_user-authentication+/\_anonymous-routes+/login.confirm.ts:125](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_user-authentication%2B/_anonymous-routes%2B/login.confirm.ts#L125) | A condition decides whether react-router#redirect runs |
| 60 | `REACT-ROUTER-008` | [app/routes/\_user-authentication+/\_anonymous-routes+/login.confirm.ts:139](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_user-authentication%2B/_anonymous-routes%2B/login.confirm.ts#L139) | A condition decides whether react-router#redirect runs |
| 61 | `REACT-ROUTER-008` | [app/routes/\_user-authentication+/\_anonymous-routes+/login.confirm.ts:187](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_user-authentication%2B/_anonymous-routes%2B/login.confirm.ts#L187) | A condition decides whether react-router#redirect runs |
| 62 | `REACT-ROUTER-008` | [app/routes/\_user-authentication+/\_anonymous-routes+/login.confirm.ts:191](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_user-authentication%2B/_anonymous-routes%2B/login.confirm.ts#L191) | Unresolved argument of react-router#redirect |
| 63 | `REACT-ROUTER-008` | [app/routes/\_user-authentication+/\_anonymous-routes+/register.confirm.ts:103](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/_user-authentication%2B/_anonymous-routes%2B/register.confirm.ts#L103) | Unresolved argument of react-router#redirect |
| 64 | `REACT-ROUTER-008` | [app/utils/toast.server.ts:83](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/utils/toast.server.ts#L83) | Unresolved argument of react-router#redirect |
| 65 | `REACT-ROUTER-009` | [app/features/onboarding/user-account/onboarding-user-account-action.server.ts:61](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/onboarding/user-account/onboarding-user-account-action.server.ts#L61) | A condition decides whether react-router#data runs |
| 66 | `REACT-ROUTER-009` | [app/features/organizations/settings/general/general-organization-settings-action.server.ts:122](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/organizations/settings/general/general-organization-settings-action.server.ts#L122) | A condition decides whether react-router#data runs |
| 67 | `REACT-ROUTER-009` | [app/features/organizations/settings/team-members/team-members-action.server.tsx:220](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/organizations/settings/team-members/team-members-action.server.tsx#L220) | A condition decides whether react-router#data runs |
| 68 | `REACT-ROUTER-009` | [app/features/user-accounts/settings/account/account-settings-action.server.ts:91](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-accounts/settings/account/account-settings-action.server.ts#L91) | A condition decides whether react-router#data runs |
| 69 | `REACT-ROUTER-009` | [app/features/user-authentication/registration/register-action.server.ts:69](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-authentication/registration/register-action.server.ts#L69) | A condition decides whether react-router#data runs |
| 70 | `STRIPE-002` | [app/features/billing/stripe-admin.server.ts:43](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/billing/stripe-admin.server.ts#L43) | Unresolved argument of stripe#default |
| 71 | `STRIPE-011` | [app/routes/api+/v1+/stripe.webhooks.ts:56](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/api%2B/v1%2B/stripe.webhooks.ts#L56) | Unresolved argument of stripe#default |
| 72 | `STRIPE-012` | [app/routes/api+/v1+/stripe.webhooks.ts:56](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/api%2B/v1%2B/stripe.webhooks.ts#L56) | Unresolved argument of stripe#default |
| 73 | `STRIPE-013` | [app/routes/api+/v1+/stripe.webhooks.ts:56](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/routes/api%2B/v1%2B/stripe.webhooks.ts#L56) | Unresolved argument of stripe#default |
| 74 | `STRIPE-015` | [app/features/billing/stripe-helpers.server.ts:57](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/billing/stripe-helpers.server.ts#L57) | A condition decides whether stripe#default runs |
| 75 | `SUPABASE-002` | [app/features/user-authentication/supabase.server.ts:37](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-authentication/supabase.server.ts#L37) | Unresolved argument of @supabase/supabase-js#createClient |
| 76 | `SUPABASE-003` | [app/features/user-authentication/supabase.server.ts:37](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/user-authentication/supabase.server.ts#L37) | Unresolved argument of @supabase/supabase-js#createClient |
| 77 | `TLR-005` | [app/test/react-test-utils.tsx:28](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/test/react-test-utils.tsx#L28) | Cannot verify @testing-library/react#render onUncaughtError |
| 78 | `TLR-007` | [app/test/react-test-utils.tsx:28](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/test/react-test-utils.tsx#L28) | Cannot verify @testing-library/react#render legacyRoot |
| 79 | `TLR-014` | [app/test/react-test-utils.tsx:28](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/test/react-test-utils.tsx#L28) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 80 | `TQ-TABLE-002` | [app/features/organizations/settings/team-members/team-members-table.tsx:309](https://github.com/janhesters/react-router-saas-template/blob/7876f19763225e1fc1ba4216bcbcdcfedf21fee0/app/features/organizations/settings/team-members/team-members-table.tsx#L309) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.14 | 0 | 223 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 130 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 124 | 0 | 0 |
| `react-i18next` | 18.0.3 | 2 | 107 | 3 | 0 |
| `react-router` | 8.5.3 | 0 | 40 | 43 | 0 |
| `react` | 19.3.1 | 0 | 69 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 8 | 14 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 14 | 3 | 4 |
| `stripe` | 23.2.0 | 0 | 9 | 5 | 1 |
| `date-fns` | 4.4.0 | 0 | 7 | 5 | 0 |
| `@aws-sdk/client-s3` | 3.1186.0 | 0 | 2 | 4 | 1 |
| `@tanstack/react-table` | 9.3.1 | 0 | 6 | 1 | 0 |
| `@supabase/supabase-js` | 2.120.0 | 0 | 2 | 2 | 0 |
| `i18next` | 27.2.11 | 0 | 3 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **747** | **80** | **6** |

<details>
<summary>Results by rule (93 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-001`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/package.json#L80-L82) | 0 | 1 | 0 | 0 |
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 2 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 0 | 2 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 2 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 5 | 3 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 2 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 2 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 2 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 2 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 2 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 2 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 19 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 9 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 36 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 3 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 2 | 29 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 77 | 0 | 0 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 1 | 38 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 35 | 5 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 3 | 0 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 1 | 0 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 0 | 1 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 1 | 0 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 1 | 0 | 0 |
| [`STRIPE-011`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L387-L395) | 0 | 0 | 1 | 0 |
| [`STRIPE-012`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L381-L412) | 0 | 0 | 1 | 0 |
| [`STRIPE-013`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/Webhooks.ts#L278-L283) | 0 | 0 | 1 | 0 |
| [`STRIPE-015`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/utils.ts#L217-L225) | 0 | 4 | 1 | 0 |
| [`STRIPE-018`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/CHANGELOG.md#L355-L355) | 0 | 1 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 1 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 1 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 1 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 3 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 3 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 3 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 1 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 54 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 39 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 4 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 1 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 2 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 25 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 25 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 44 | 0 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 52 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 41 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 5 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 19 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 6 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 10 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 10 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 43 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 11 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 51 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 73 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/lib-storage`, `@aws-sdk/s3-request-presigner`, `@axe-core/playwright`, `@base-ui/react`, `@commitlint/cli`, `@commitlint/config-conventional`, `@conform-to/react`, `@conform-to/zod`, `@epic-web/client-hints`, `@epic-web/invariant`, `@faker-js/faker`, `@nichtsam/helmet`, `@oslojs/crypto`, `@oslojs/encoding`, `@paralleldrive/cuid2`, `@playwright/test`, `@prisma/adapter-pg`, `@radix-ui/react-visually-hidden`, `@react-email/components`, `@react-router/dev`, `@react-router/node`, `@react-router/remix-routes-option-adapter`, `@react-router/serve`, `@remix-run/form-data-parser`, `@rolldown/plugin-transform-imports`, `@shadcn/lint`, `@supabase/ssr`, `@tabler/icons-react`, `@tailwindcss/vite`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/canvas-confetti`, `@types/node`, `@types/pg`, `@types/ramda`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `canvas-confetti`, `class-variance-authority`, `clsx`, `cmdk`, `cobe`, `commitizen`, `copy-to-clipboard`, `cz-conventional-changelog`, `dotenv`, `eslint-plugin-no-only-tests`, `eslint-plugin-perfectionist`, `happy-dom`, `husky`, `i18next-browser-languagedetector`, `i18next-fetch-backend`, `input-otp`, `isbot`, `lint-staged`, `motion`, `msw`, `oxfmt`, `oxlint`, `oxlint-tsgolint`, `pretty-cache-header`, `prisma`, `ramda`, `react-icons`, `react-router-devtools`, `remix-flat-routes`, `remix-i18next`, `remix-utils`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/janhesters/react-router-saas-template.git
cd react-router-saas-template
git checkout 7876f19763225e1fc1ba4216bcbcdcfedf21fee0
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
