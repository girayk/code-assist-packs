# light-cloud-com/tutorial-saas-starter

The scan reported no problems. 91 of the 1,250 checks stayed open.

| | |
|---|---|
| Project | [light-cloud-com/tutorial-saas-starter](https://github.com/light-cloud-com/tutorial-saas-starter) |
| Commit | [`3d89f6f`](https://github.com/light-cloud-com/tutorial-saas-starter/tree/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 132 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,250 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 409 | The code follows the rule |
| Open | 91 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 750 | The rule does not concern this place or the installed version |
| **Total** | **1,250** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [light-cloud-com__tutorial-saas-starter.csv](light-cloud-com__tutorial-saas-starter.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 38 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 15 | Another function builds it. |
| The call cannot be followed | 11 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **91** | |

<details>
<summary>All 91 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/lib/auth.ts:80](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/auth.ts#L80) | Cannot verify better-auth#betterAuth secret |
| 2 | `DRIZZLE-006` | [src/lib/auth.ts:162](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/auth.ts#L162) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 3 | `DRIZZLE-006` | [src/lib/projects.ts:47](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/projects.ts#L47) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 4 | `DRIZZLE-018` | [src/lib/help-history.ts:18](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/help-history.ts#L18) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 5 | `NEXT-FETCH-001` | [src/app/(app)/dashboard/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/(app)/layout.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/layout.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/(app)/projects/\[id\]/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/projects/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/(app)/projects/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/projects/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/(app)/settings/account/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/account/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/(app)/settings/api-keys/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/api-keys/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/(app)/settings/billing/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/billing/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/(app)/settings/layout.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/layout.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/(app)/settings/members/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/members/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/(app)/settings/workspace/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/workspace/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [src/app/(auth)/invite/\[id\]/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28auth%29/invite/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [src/app/(auth)/sign-in/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28auth%29/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [src/app/(auth)/sign-up/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28auth%29/sign-up/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [src/app/(marketing)/layout.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28marketing%29/layout.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [src/app/(marketing)/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28marketing%29/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [src/app/(marketing)/pricing/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28marketing%29/pricing/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [src/app/admin/layout.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/admin/layout.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [src/app/admin/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [src/app/onboarding/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/onboarding/page.tsx#L1) | Unresolved nested view calls |
| 24 | `NEXT-HANDLER-001` | [src/app/api/ask/route.ts:7](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/ask/route.ts#L7) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:5](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved entry GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:5](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved entry POST |
| 27 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:6](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/health/route.ts#L6) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [src/app/api/help/route.ts:13](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/help/route.ts#L13) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/help/route.ts:20](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/help/route.ts#L20) | Unresolved result flow for DELETE |
| 30 | `NEXT-HANDLER-001` | [src/app/api/help/route.ts:28](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/help/route.ts#L28) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [src/app/run/route.ts:7](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/run/route.ts#L7) | Unresolved result flow for POST |
| 32 | `NEXT-HANDLER-001` | [src/lib/api.ts:24](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/api.ts#L24) | Unresolved result flow for DELETE |
| 33 | `NEXT-HANDLER-001` | [src/lib/api.ts:24](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/api.ts#L24) | Unresolved result flow for GET |
| 34 | `NEXT-HANDLER-001` | [src/lib/api.ts:24](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/api.ts#L24) | Unresolved result flow for PATCH |
| 35 | `NEXT-HANDLER-001` | [src/lib/api.ts:24](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/api.ts#L24) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [src/lib/api.ts:24](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/api.ts#L24) | Unresolved result flow for POST |
| 37 | `NEXT-ISR-001` | [src/app/api/ask/route.ts:7](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/ask/route.ts#L7) | Unresolved invocation target |
| 38 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:5](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved entry GET |
| 39 | `NEXT-ISR-001` | [src/app/api/auth/\[...all\]/route.ts:5](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/auth/%5B...all%5D/route.ts#L5) | Unresolved entry POST |
| 40 | `NEXT-ISR-001` | [src/app/api/health/route.ts:6](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/health/route.ts#L6) | Unsupported invocation path |
| 41 | `NEXT-ISR-001` | [src/app/api/help/route.ts:13](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/help/route.ts#L13) | Unsupported invocation expression |
| 42 | `NEXT-ISR-001` | [src/app/api/help/route.ts:20](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/help/route.ts#L20) | Unsupported invocation expression |
| 43 | `NEXT-ISR-001` | [src/app/api/help/route.ts:28](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/help/route.ts#L28) | Unsupported invocation expression |
| 44 | `NEXT-ISR-001` | [src/app/api/v1/projects/\[id\]/route.ts:6](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/v1/projects/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 45 | `NEXT-ISR-001` | [src/app/api/v1/projects/\[id\]/route.ts:11](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/v1/projects/%5Bid%5D/route.ts#L11) | Unresolved invocation target |
| 46 | `NEXT-ISR-001` | [src/app/api/v1/projects/\[id\]/route.ts:16](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/v1/projects/%5Bid%5D/route.ts#L16) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [src/app/api/v1/projects/route.ts:5](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/v1/projects/route.ts#L5) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [src/app/api/v1/projects/route.ts:8](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/api/v1/projects/route.ts#L8) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [src/app/run/route.ts:7](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/run/route.ts#L7) | Unsupported invocation expression |
| 50 | `NEXT-LINK-001` | [src/app/(app)/dashboard/page.tsx:72](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/dashboard/page.tsx#L72) | Cannot verify next/link#default href, as |
| 51 | `NEXT-LINK-001` | [src/app/(app)/dashboard/page.tsx:175](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/dashboard/page.tsx#L175) | Cannot verify next/link#default href, as |
| 52 | `NEXT-LINK-001` | [src/app/(app)/dashboard/page.tsx:186](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/dashboard/page.tsx#L186) | Cannot verify next/link#default href, as |
| 53 | `NEXT-LINK-001` | [src/app/onboarding/invite-step.tsx:27](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/onboarding/invite-step.tsx#L27) | Cannot verify next/link#default href, as |
| 54 | `NEXT-LINK-001` | [src/components/auth-card.tsx:20](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/components/auth-card.tsx#L20) | Cannot verify next/link#default href, as |
| 55 | `NEXT-LINK-001` | [src/components/confirm-action.tsx:105](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/components/confirm-action.tsx#L105) | Cannot verify next/link#default href, as |
| 56 | `NEXT-LINK-001` | [src/components/logo.tsx:6](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/components/logo.tsx#L6) | Cannot verify next/link#default href, as |
| 57 | `NEXT-LINK-001` | [src/components/nav-link.tsx:29](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/components/nav-link.tsx#L29) | Cannot verify next/link#default href, as |
| 58 | `NEXT-LINK-001` | [src/components/page-header.tsx:23](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/components/page-header.tsx#L23) | Cannot verify next/link#default href, as |
| 59 | `NEXT-LINK-001` | [src/components/site-footer.tsx:24](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/components/site-footer.tsx#L24) | Cannot verify next/link#default href, as |
| 60 | `NEXT-LINK-001` | [src/components/site-header.tsx:34](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/components/site-header.tsx#L34) | Cannot verify next/link#default href, as |
| 61 | `NEXT-LINK-001` | [src/components/site-header.tsx:49](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/components/site-header.tsx#L49) | Cannot verify next/link#default href, as |
| 62 | `NEXT-RSC-001` | [src/app/(app)/dashboard/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-RSC-001` | [src/app/(app)/layout.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/layout.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [src/app/(app)/projects/\[id\]/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/projects/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [src/app/(app)/projects/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/projects/page.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-RSC-001` | [src/app/(app)/settings/account/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/account/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-RSC-001` | [src/app/(app)/settings/api-keys/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/api-keys/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [src/app/(app)/settings/billing/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/billing/page.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-RSC-001` | [src/app/(app)/settings/layout.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/layout.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-RSC-001` | [src/app/(app)/settings/members/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/members/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-RSC-001` | [src/app/(app)/settings/workspace/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28app%29/settings/workspace/page.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-RSC-001` | [src/app/(auth)/invite/\[id\]/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28auth%29/invite/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NEXT-RSC-001` | [src/app/(auth)/sign-in/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28auth%29/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 74 | `NEXT-RSC-001` | [src/app/(auth)/sign-up/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28auth%29/sign-up/page.tsx#L1) | Unresolved nested view calls |
| 75 | `NEXT-RSC-001` | [src/app/(marketing)/layout.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28marketing%29/layout.tsx#L1) | Unresolved nested view calls |
| 76 | `NEXT-RSC-001` | [src/app/(marketing)/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28marketing%29/page.tsx#L1) | Unresolved nested view calls |
| 77 | `NEXT-RSC-001` | [src/app/(marketing)/pricing/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/%28marketing%29/pricing/page.tsx#L1) | Unresolved nested view calls |
| 78 | `NEXT-RSC-001` | [src/app/admin/layout.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/admin/layout.tsx#L1) | Unresolved nested view calls |
| 79 | `NEXT-RSC-001` | [src/app/admin/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 80 | `NEXT-RSC-001` | [src/app/onboarding/page.tsx:1](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/app/onboarding/page.tsx#L1) | Unresolved nested view calls |
| 81 | `OPENAI-002` | [src/lib/help.ts:33](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/help.ts#L33) | Unresolved argument of openai#default |
| 82 | `OPENAI-003` | [src/lib/help.ts:33](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/help.ts#L33) | Cannot verify openai#default httpAgent |
| 83 | `PG-011` | [scripts/migrate.mjs:16](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/scripts/migrate.mjs#L16) | Cannot verify pg#default.Client sslnegotiation |
| 84 | `REACT-005` | [src/components/form.tsx:118](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/components/form.tsx#L118) | Unresolved argument of react#useContext |
| 85 | `RESEND-004` | [src/lib/email.ts:6](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/email.ts#L6) | A condition decides whether resend#Resend runs |
| 86 | `STRIPE-002` | [src/lib/auth.ts:58](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/auth.ts#L58) | A condition decides whether stripe#default runs |
| 87 | `STRIPE-003` | [src/lib/auth.ts:58](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/auth.ts#L58) | A condition decides whether stripe#default runs |
| 88 | `STRIPE-008` | [src/lib/auth.ts:58](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/auth.ts#L58) | A condition decides whether stripe#default runs |
| 89 | `STRIPE-009` | [src/lib/auth.ts:58](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/auth.ts#L58) | A condition decides whether stripe#default runs |
| 90 | `STRIPE-010` | [src/lib/auth.ts:58](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/auth.ts#L58) | A condition decides whether stripe#default runs |
| 91 | `ZOD-027` | [src/lib/validation.ts:25](https://github.com/light-cloud-com/tutorial-saas-starter/blob/3d89f6fbda66ecac1c296d4e92225dd5d330fcf8/src/lib/validation.ts#L25) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.5.3 | 0 | 228 | 76 | 747 |
| `drizzle-orm` | 0.45.4 | 0 | 126 | 3 | 0 |
| `zod` | 4.6.7 | 0 | 21 | 1 | 0 |
| `react` | 19.3.1 | 0 | 18 | 1 | 0 |
| `pg` | 8.23.1 | 0 | 9 | 1 | 2 |
| `stripe` | 23.4.0 | 0 | 1 | 5 | 0 |
| `better-auth` | 1.7.31 | 0 | 1 | 1 | 1 |
| `openai` | 7.80.0 | 0 | 1 | 2 | 0 |
| `vitest` | 5.1.2 | 0 | 3 | 0 | 0 |
| `resend` | 6.50.0 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **409** | **91** | **750** |

<details>
<summary>Results by rule (73 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 11 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 5 | 2 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 99 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 2 | 1 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 32 | 0 | 290 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 28 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 322 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 54 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 19 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 19 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 13 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 13 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 34 | 12 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 3 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 27 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 72 | 19 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 13 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 34 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 3 | 0 | 23 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 1 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 1 | 0 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 1 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 1 | 0 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 0 | 1 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 1 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 1 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 1 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 1 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 2 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 6 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`STRIPE-001`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/package.json#L24-L26) | 0 | 1 | 0 | 0 |
| [`STRIPE-002`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1355-L1372) | 0 | 0 | 1 | 0 |
| [`STRIPE-003`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1590-L1627) | 0 | 0 | 1 | 0 |
| [`STRIPE-008`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1363-L1365) | 0 | 0 | 1 | 0 |
| [`STRIPE-009`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L964-L980) | 0 | 0 | 1 | 0 |
| [`STRIPE-010`](https://github.com/stripe/stripe-node/blob/56bd3cdbdfb4ea89d9f178735d931888844fcc90/src/stripe.core.ts#L1378-L1385) | 0 | 0 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 2 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 13 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/stripe`, `@tailwindcss/postcss`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `drizzle-kit`, `eslint`, `eslint-config-next`, `lucide-react`, `next-themes`, `radix-ui`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/light-cloud-com/tutorial-saas-starter.git
cd tutorial-saas-starter
git checkout 3d89f6fbda66ecac1c296d4e92225dd5d330fcf8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
