# CivicTechWR/accessible-housing-portal

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [CivicTechWR/accessible-housing-portal](https://github.com/CivicTechWR/accessible-housing-portal) |
| Commit | [`aedb8b3`](https://github.com/CivicTechWR/accessible-housing-portal/tree/aedb8b335b97cc58896af310d5fd70dbf61a39ca) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 392 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,028 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 1,189 | The code follows the rule |
| Open | 119 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,719 | The rule does not concern this place or the installed version |
| **Total** | **3,028** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CivicTechWR__accessible-housing-portal.csv](CivicTechWR__accessible-housing-portal.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 1 place

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.2 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 48 | Another function builds it. |
| A value cannot be read with certainty | 30 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 20 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 16 | It comes from other components or from a condition. |
| The call cannot be followed | 4 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A configuration value cannot be read | 1 | For example, a function builds the configuration. |
| **Total** | **119** | |

<details>
<summary>All 119 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [lib/auth.ts:46](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/lib/auth.ts#L46) | Cannot verify better-auth#betterAuth secret |
| 2 | `DATEFNS-008` | [components/listing-details/ListingDetails.tsx:74](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/listing-details/ListingDetails.tsx#L74) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-009` | [components/listing-details/ListingDetails.tsx:73](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/listing-details/ListingDetails.tsx#L73) | Unresolved argument of date-fns#parseISO |
| 4 | `DRIZZLE-009` | [db/seed.ts:28](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/db/seed.ts#L28) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 5 | `DRIZZLE-009` | [db/seed.ts:64](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/db/seed.ts#L64) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 6 | `DRIZZLE-009` | [db/seed.ts:74](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/db/seed.ts#L74) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 7 | `DRIZZLE-009` | [db/seed.ts:117](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/db/seed.ts#L117) | Cannot verify drizzle-orm/postgres-js#drizzle target, set |
| 8 | `DRIZZLE-018` | [db/seed.ts:28](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/db/seed.ts#L28) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 9 | `NEXT-ACTION-001` | [components/date-picker/DatePicker.tsx:15](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/date-picker/DatePicker.tsx#L15) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [components/feature-accordian/FeatureAccordian.tsx:28](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/feature-accordian/FeatureAccordian.tsx#L28) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [components/listing-filter/ListingFilter.tsx:30](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/listing-filter/ListingFilter.tsx#L30) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [components/map-view/MapView.tsx:93](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/map-view/MapView.tsx#L93) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [components/ui/accordion.tsx:83](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/accordion.tsx#L83) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [components/ui/accordion.tsx:83](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/accordion.tsx#L83) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [components/ui/accordion.tsx:83](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/accordion.tsx#L83) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [components/ui/accordion.tsx:83](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/accordion.tsx#L83) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [components/ui/calendar.tsx:208](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/calendar.tsx#L208) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [components/ui/calendar.tsx:208](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/calendar.tsx#L208) | Conditional module reachability |
| 19 | `NEXT-CACHE-001` | [components/date-picker/DatePicker.tsx:15](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/date-picker/DatePicker.tsx#L15) | Conditional module reachability |
| 20 | `NEXT-CACHE-001` | [components/feature-accordian/FeatureAccordian.tsx:28](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/feature-accordian/FeatureAccordian.tsx#L28) | Conditional module reachability |
| 21 | `NEXT-CACHE-001` | [components/listing-filter/ListingFilter.tsx:30](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/listing-filter/ListingFilter.tsx#L30) | Conditional module reachability |
| 22 | `NEXT-CACHE-001` | [components/map-view/MapView.tsx:93](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/map-view/MapView.tsx#L93) | Conditional module reachability |
| 23 | `NEXT-CACHE-001` | [components/ui/accordion.tsx:83](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/accordion.tsx#L83) | Conditional module reachability |
| 24 | `NEXT-CACHE-001` | [components/ui/accordion.tsx:83](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/accordion.tsx#L83) | Conditional module reachability |
| 25 | `NEXT-CACHE-001` | [components/ui/accordion.tsx:83](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/accordion.tsx#L83) | Conditional module reachability |
| 26 | `NEXT-CACHE-001` | [components/ui/accordion.tsx:83](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/accordion.tsx#L83) | Conditional module reachability |
| 27 | `NEXT-CACHE-001` | [components/ui/calendar.tsx:208](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/calendar.tsx#L208) | Conditional module reachability |
| 28 | `NEXT-CACHE-001` | [components/ui/calendar.tsx:208](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/calendar.tsx#L208) | Conditional module reachability |
| 29 | `NEXT-CONFIG-002` | [next.config.ts:9](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/next.config.ts#L9) | Unresolved configuration field distDir |
| 30 | `NEXT-FETCH-001` | [app/(admin)/admin/invite/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/%28admin%29/admin/invite/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-FETCH-001` | [app/(admin)/admin/users/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/%28admin%29/admin/users/page.tsx#L1) | Unresolved nested view calls |
| 32 | `NEXT-FETCH-001` | [app/invite/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/invite/page.tsx#L1) | Unresolved nested view calls |
| 33 | `NEXT-FETCH-001` | [app/layout.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/layout.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-FETCH-001` | [app/listings/\[id\]/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/listings/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-FETCH-001` | [app/listings/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/listings/page.tsx#L1) | Unresolved nested view calls |
| 36 | `NEXT-FETCH-001` | [app/manage-account/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/manage-account/page.tsx#L1) | Unresolved nested view calls |
| 37 | `NEXT-FETCH-001` | [app/sign-in/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 38 | `NEXT-HANDLER-001` | [app/api/admin/account-invites/route.ts:10](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/account-invites/route.ts#L10) | Unresolved entry GET |
| 39 | `NEXT-HANDLER-001` | [app/api/admin/accounts/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/accounts/%5Bid%5D/route.ts#L17) | Unresolved entry DELETE |
| 40 | `NEXT-HANDLER-001` | [app/api/admin/accounts/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/accounts/%5Bid%5D/route.ts#L17) | Unresolved entry GET |
| 41 | `NEXT-HANDLER-001` | [app/api/admin/accounts/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/accounts/%5Bid%5D/route.ts#L17) | Unresolved entry PUT |
| 42 | `NEXT-HANDLER-001` | [app/api/admin/accounts/route.ts:12](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/accounts/route.ts#L12) | Unresolved entry GET |
| 43 | `NEXT-HANDLER-001` | [app/api/admin/accounts/route.ts:12](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/accounts/route.ts#L12) | Unresolved entry POST |
| 44 | `NEXT-HANDLER-001` | [app/api/admin/custom-listing-fields/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/%5Bid%5D/route.ts#L17) | Unresolved entry DELETE |
| 45 | `NEXT-HANDLER-001` | [app/api/admin/custom-listing-fields/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/%5Bid%5D/route.ts#L17) | Unresolved entry GET |
| 46 | `NEXT-HANDLER-001` | [app/api/admin/custom-listing-fields/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/%5Bid%5D/route.ts#L17) | Unresolved entry PUT |
| 47 | `NEXT-HANDLER-001` | [app/api/admin/custom-listing-fields/reorder/route.ts:10](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/reorder/route.ts#L10) | Unresolved entry PUT |
| 48 | `NEXT-HANDLER-001` | [app/api/admin/custom-listing-fields/route.ts:15](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/route.ts#L15) | Unresolved entry GET |
| 49 | `NEXT-HANDLER-001` | [app/api/admin/custom-listing-fields/route.ts:15](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/route.ts#L15) | Unresolved entry POST |
| 50 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:9](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/auth/%5B...all%5D/route.ts#L9) | Unresolved entry GET |
| 51 | `NEXT-HANDLER-001` | [app/api/auth/\[...all\]/route.ts:11](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/auth/%5B...all%5D/route.ts#L11) | Unresolved result flow for POST |
| 52 | `NEXT-HANDLER-001` | [app/api/custom-listing-fields/route.ts:9](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/custom-listing-fields/route.ts#L9) | Unresolved entry GET |
| 53 | `NEXT-HANDLER-001` | [app/api/image-uploads/\[id\]/handlers.ts:15](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/image-uploads/%5Bid%5D/handlers.ts#L15) | Unresolved result flow for GET |
| 54 | `NEXT-HANDLER-001` | [app/api/image-uploads/handlers.ts:12](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/image-uploads/handlers.ts#L12) | Unresolved result flow for POST |
| 55 | `NEXT-HANDLER-001` | [app/api/listing-drafts/route.ts:7](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listing-drafts/route.ts#L7) | Unresolved entry POST |
| 56 | `NEXT-HANDLER-001` | [app/api/listings/\[id\]/archive/route.ts:7](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/archive/route.ts#L7) | Unresolved entry POST |
| 57 | `NEXT-HANDLER-001` | [app/api/listings/\[id\]/duplicate/route.ts:11](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/duplicate/route.ts#L11) | Unresolved entry POST |
| 58 | `NEXT-HANDLER-001` | [app/api/listings/\[id\]/editor/route.ts:7](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/editor/route.ts#L7) | Unresolved entry GET |
| 59 | `NEXT-HANDLER-001` | [app/api/listings/\[id\]/route.ts:18](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/route.ts#L18) | Unresolved entry GET |
| 60 | `NEXT-HANDLER-001` | [app/api/listings/\[id\]/route.ts:18](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/route.ts#L18) | Unresolved entry PATCH |
| 61 | `NEXT-HANDLER-001` | [app/api/listings/\[id\]/route.ts:18](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/route.ts#L18) | Unresolved entry PUT |
| 62 | `NEXT-HANDLER-001` | [app/api/listings/route.ts:7](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/route.ts#L7) | Unresolved entry GET |
| 63 | `NEXT-HANDLER-001` | [app/api/webhooks/resend/route.ts:8](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/webhooks/resend/route.ts#L8) | Unresolved result flow for POST |
| 64 | `NEXT-ISR-001` | [app/api/admin/account-invites/route.ts:10](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/account-invites/route.ts#L10) | Unresolved entry GET |
| 65 | `NEXT-ISR-001` | [app/api/admin/accounts/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/accounts/%5Bid%5D/route.ts#L17) | Unresolved entry DELETE |
| 66 | `NEXT-ISR-001` | [app/api/admin/accounts/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/accounts/%5Bid%5D/route.ts#L17) | Unresolved entry GET |
| 67 | `NEXT-ISR-001` | [app/api/admin/accounts/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/accounts/%5Bid%5D/route.ts#L17) | Unresolved entry PUT |
| 68 | `NEXT-ISR-001` | [app/api/admin/accounts/route.ts:12](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/accounts/route.ts#L12) | Unresolved entry GET |
| 69 | `NEXT-ISR-001` | [app/api/admin/accounts/route.ts:12](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/accounts/route.ts#L12) | Unresolved entry POST |
| 70 | `NEXT-ISR-001` | [app/api/admin/custom-listing-fields/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/%5Bid%5D/route.ts#L17) | Unresolved entry DELETE |
| 71 | `NEXT-ISR-001` | [app/api/admin/custom-listing-fields/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/%5Bid%5D/route.ts#L17) | Unresolved entry GET |
| 72 | `NEXT-ISR-001` | [app/api/admin/custom-listing-fields/\[id\]/route.ts:17](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/%5Bid%5D/route.ts#L17) | Unresolved entry PUT |
| 73 | `NEXT-ISR-001` | [app/api/admin/custom-listing-fields/reorder/route.ts:10](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/reorder/route.ts#L10) | Unresolved entry PUT |
| 74 | `NEXT-ISR-001` | [app/api/admin/custom-listing-fields/route.ts:15](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/route.ts#L15) | Unresolved entry GET |
| 75 | `NEXT-ISR-001` | [app/api/admin/custom-listing-fields/route.ts:15](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/admin/custom-listing-fields/route.ts#L15) | Unresolved entry POST |
| 76 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:9](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/auth/%5B...all%5D/route.ts#L9) | Unresolved entry GET |
| 77 | `NEXT-ISR-001` | [app/api/auth/\[...all\]/route.ts:11](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/auth/%5B...all%5D/route.ts#L11) | Unresolved invocation target |
| 78 | `NEXT-ISR-001` | [app/api/custom-listing-fields/route.ts:9](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/custom-listing-fields/route.ts#L9) | Unresolved entry GET |
| 79 | `NEXT-ISR-001` | [app/api/image-uploads/\[id\]/route.ts:3](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/image-uploads/%5Bid%5D/route.ts#L3) | Unresolved invocation target |
| 80 | `NEXT-ISR-001` | [app/api/image-uploads/route.ts:3](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/image-uploads/route.ts#L3) | Unsupported invocation path |
| 81 | `NEXT-ISR-001` | [app/api/listing-drafts/route.ts:7](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listing-drafts/route.ts#L7) | Unresolved entry POST |
| 82 | `NEXT-ISR-001` | [app/api/listings/\[id\]/archive/route.ts:7](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/archive/route.ts#L7) | Unresolved entry POST |
| 83 | `NEXT-ISR-001` | [app/api/listings/\[id\]/duplicate/route.ts:11](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/duplicate/route.ts#L11) | Unresolved entry POST |
| 84 | `NEXT-ISR-001` | [app/api/listings/\[id\]/editor/route.ts:7](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/editor/route.ts#L7) | Unresolved entry GET |
| 85 | `NEXT-ISR-001` | [app/api/listings/\[id\]/route.ts:18](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/route.ts#L18) | Unresolved entry GET |
| 86 | `NEXT-ISR-001` | [app/api/listings/\[id\]/route.ts:18](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/route.ts#L18) | Unresolved entry PATCH |
| 87 | `NEXT-ISR-001` | [app/api/listings/\[id\]/route.ts:18](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/%5Bid%5D/route.ts#L18) | Unresolved entry PUT |
| 88 | `NEXT-ISR-001` | [app/api/listings/route.ts:7](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/listings/route.ts#L7) | Unresolved entry GET |
| 89 | `NEXT-ISR-001` | [app/api/webhooks/resend/route.ts:8](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/api/webhooks/resend/route.ts#L8) | Unresolved invocation target |
| 90 | `NEXT-LINK-001` | [app/my-listings/MyListingsClient.tsx:260](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/my-listings/MyListingsClient.tsx#L260) | Cannot verify next/link#default href, as |
| 91 | `NEXT-LINK-001` | [app/my-listings/MyListingsClient.tsx:264](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/my-listings/MyListingsClient.tsx#L264) | Cannot verify next/link#default href, as |
| 92 | `NEXT-LINK-001` | [components/community-agreement/CommunityAgreementTerms.tsx:27](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/community-agreement/CommunityAgreementTerms.tsx#L27) | Cannot verify next/link#default href, as |
| 93 | `NEXT-LINK-001` | [components/listing-details/ListingDetails.tsx:221](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/listing-details/ListingDetails.tsx#L221) | Cannot verify next/link#default href, as |
| 94 | `NEXT-LINK-001` | [components/listing-details/WalkScore.tsx:32](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/listing-details/WalkScore.tsx#L32) | Cannot verify next/link#default href, as |
| 95 | `NEXT-LINK-001` | [components/privacy-notice/PrivacyNoticeContent.tsx:11](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/privacy-notice/PrivacyNoticeContent.tsx#L11) | Cannot verify next/link#default href, as |
| 96 | `NEXT-LINK-001` | [components/site-footer/SiteFooter.tsx:38](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/site-footer/SiteFooter.tsx#L38) | Cannot verify next/link#default href, as |
| 97 | `NEXT-RSC-001` | [app/(admin)/admin/invite/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/%28admin%29/admin/invite/page.tsx#L1) | Unresolved nested view calls |
| 98 | `NEXT-RSC-001` | [app/(admin)/admin/users/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/%28admin%29/admin/users/page.tsx#L1) | Unresolved nested view calls |
| 99 | `NEXT-RSC-001` | [app/invite/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/invite/page.tsx#L1) | Unresolved nested view calls |
| 100 | `NEXT-RSC-001` | [app/layout.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/layout.tsx#L1) | Unresolved nested view calls |
| 101 | `NEXT-RSC-001` | [app/listings/\[id\]/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/listings/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 102 | `NEXT-RSC-001` | [app/listings/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/listings/page.tsx#L1) | Unresolved nested view calls |
| 103 | `NEXT-RSC-001` | [app/manage-account/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/manage-account/page.tsx#L1) | Unresolved nested view calls |
| 104 | `NEXT-RSC-001` | [app/sign-in/page.tsx:1](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 105 | `REACT-013` | [lib/useMediaQuery.ts:58](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/lib/useMediaQuery.ts#L58) | Unresolved argument of react#useSyncExternalStore |
| 106 | `REACT-014` | [lib/useMediaQuery.ts:58](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/lib/useMediaQuery.ts#L58) | Unresolved argument of react#useSyncExternalStore |
| 107 | `RESEND-004` | [lib/email.ts:176](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/lib/email.ts#L176) | Unresolved argument of resend#Resend |
| 108 | `RESEND-006` | [lib/email-delivery/resend-webhook.ts:106](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/lib/email-delivery/resend-webhook.ts#L106) | Cannot verify resend#Resend payload, webhookSecret, headers, headers.id, headers.timestamp, headers.signature |
| 109 | `RHF-001` | [components/ui/form.tsx:37](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/form.tsx#L37) | Cannot verify react-hook-form#Controller render |
| 110 | `RHF-010` | [components/ui/form.tsx:37](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/ui/form.tsx#L37) | Cannot verify react-hook-form#Controller name |
| 111 | `TQ-QUERY-002` | [app/query-provider.tsx:26](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/query-provider.tsx#L26) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 112 | `TQ-QUERY-006` | [app/listing-form/useGetListingQuery.ts:20](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/listing-form/useGetListingQuery.ts#L20) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 113 | `TQ-QUERY-006` | [app/listings/useListingsQuery.ts:41](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/listings/useListingsQuery.ts#L41) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 114 | `TQ-QUERY-012` | [app/listing-form/useGetListingQuery.ts:20](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/listing-form/useGetListingQuery.ts#L20) | Cannot verify @tanstack/react-query#useQuery enabled |
| 115 | `TQ-QUERY-012` | [components/admin-invite/useAdminInvite.ts:35](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/components/admin-invite/useAdminInvite.ts#L35) | Cannot verify @tanstack/react-query#useQuery enabled |
| 116 | `TQ-QUERY-013` | [app/my-listings/MyListingsClient.unit.test.tsx:31](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/app/my-listings/MyListingsClient.unit.test.tsx#L31) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 117 | `ZOD-027` | [lib/email-delivery/resend-webhook.ts:115](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/lib/email-delivery/resend-webhook.ts#L115) | Unresolved argument of zod#z.object |
| 118 | `ZOD-027` | [shared/schemas/account-management.ts:42](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/shared/schemas/account-management.ts#L42) | Unresolved argument of zod#z.object |
| 119 | `ZOD-056` | [lib/email-delivery/resend-webhook.ts:115](https://github.com/CivicTechWR/accessible-housing-portal/blob/aedb8b335b97cc58896af310d5fd70dbf61a39ca/lib/email-delivery/resend-webhook.ts#L115) | Cannot verify zod#z.string errorMap, invalid_type_error, required_error |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.6 | 0 | 271 | 96 | 1,640 |
| `@testing-library/react` | 16.3.2 | 0 | 300 | 0 | 78 |
| `zod` | 4.6.6 | 0 | 332 | 3 | 0 |
| `react` | 19.2.4 | 0 | 138 | 2 | 0 |
| `@tanstack/react-query` | 5.100.6 | 0 | 72 | 6 | 0 |
| `drizzle-orm` | 0.45.2 | 1 | 47 | 5 | 0 |
| `react-hook-form` | 7.72.1 | 0 | 21 | 2 | 0 |
| `resend` | 6.12.4 | 0 | 4 | 2 | 0 |
| `better-auth` | 1.7.18 | 0 | 1 | 1 | 1 |
| `date-fns` | 4.1.0 | 0 | 1 | 2 | 0 |
| `pg-boss` | 12.18.3 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **1,189** | **119** | **1,719** |

<details>
<summary>Results by rule (102 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 0 | 1 |
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 1 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 18 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 1 | 1 | 0 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 0 | 4 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 4 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 4 | 1 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 4 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 5 | 10 | 754 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 33 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 10 | 759 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 38 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 11 | 8 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 14 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 26 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-INSTRUMENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/lib/router-utils/instrumentation-globals.external.ts#L156-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 26 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 24 | 7 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 19 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 158 | 8 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 26 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 36 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 18 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PGBOSS-001`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/src/attorney.ts#L506-L512) | 0 | 1 | 0 | 0 |
| [`PGBOSS-006`](https://github.com/timgit/pg-boss/blob/1867b043fde7cf79c5cadd24a955e3478a391b89/package.json#L1-L13) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 4 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 28 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 23 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 71 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 1 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 1 | 0 | 0 |
| [`RESEND-006`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/webhooks/webhooks.ts#L130-L137) | 0 | 0 | 1 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 4 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 4 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 4 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 4 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 4 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 56 | 0 | 16 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 7 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 72 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 7 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 16 | 0 | 56 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 0 | 6 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 45 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 16 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 72 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 3 | 2 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 3 | 2 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 4 | 1 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 5 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 5 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 15 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 100 | 2 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 24 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 30 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 158 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@better-auth/drizzle-adapter`, `@better-auth/passkey`, `@hookform/resolvers`, `@hugeicons/core-free-icons`, `@hugeicons/react`, `@playwright/test`, `@tailwindcss/postcss`, `@testing-library/jest-dom`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@vis.gl/react-maplibre`, `class-variance-authority`, `clsx`, `dotenv`, `drizzle-kit`, `embla-carousel-react`, `gitleaks-secret-scanner`, `husky`, `jest`, `jest-environment-jsdom`, `lint-staged`, `maplibre-gl`, `next-rest-framework`, `next-themes`, `nuqs`, `oxfmt`, `oxlint`, `postgres`, `qrcode.react`, `radix-ui`, `react-day-picker`, `server-only`, `sharp`, `tailwind-merge`, `ts-jest`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CivicTechWR/accessible-housing-portal.git
cd accessible-housing-portal
git checkout aedb8b335b97cc58896af310d5fd70dbf61a39ca
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
