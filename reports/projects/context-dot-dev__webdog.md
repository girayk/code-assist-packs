# context-dot-dev/webdog

The scan reported no problems. 64 of the 1,153 checks stayed open.

| | |
|---|---|
| Project | [context-dot-dev/webdog](https://github.com/context-dot-dev/webdog), "Open-source website change monitoring — scrape, diff, notify." |
| Commit | [`4fd062d`](https://github.com/context-dot-dev/webdog/tree/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 133 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,153 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 260 | The code follows the rule |
| Open | 64 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 829 | The rule does not concern this place or the installed version |
| **Total** | **1,153** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [context-dot-dev__webdog.csv](context-dot-dev__webdog.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 35 | Another function builds it. |
| The rendered output cannot be read | 24 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **64** | |

<details>
<summary>All 64 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BETTER-AUTH-004` | [src/lib/auth.ts:187](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/lib/auth.ts#L187) | Cannot verify better-auth#betterAuth secret |
| 2 | `BETTER-AUTH-005` | [src/lib/auth.ts:187](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/lib/auth.ts#L187) | Cannot verify better-auth#betterAuth secrets |
| 3 | `NEXT-FETCH-001` | [src/app/dashboard/alerts/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/alerts/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/dashboard/layout.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/dashboard/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/dashboard/settings/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/settings/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [src/app/dashboard/websites/\[id\]/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/websites/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [src/app/invite/\[token\]/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/invite/%5Btoken%5D/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [src/app/onboarding/context-dev/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/onboarding/context-dev/page.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [src/app/share/\[token\]/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/share/%5Btoken%5D/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [src/app/sign-in/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [src/app/sign-up/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/sign-up/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-HANDLER-001` | [src/app/api/account/active/route.ts:11](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/account/active/route.ts#L11) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [src/app/api/account/invites/\[id\]/route.ts:10](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/account/invites/%5Bid%5D/route.ts#L10) | Unresolved result flow for DELETE |
| 16 | `NEXT-HANDLER-001` | [src/app/api/account/invites/redeem/route.ts:13](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/account/invites/redeem/route.ts#L13) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [src/app/api/account/invites/route.ts:18](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/account/invites/route.ts#L18) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [src/app/api/account/invites/route.ts:50](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/account/invites/route.ts#L50) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [src/app/api/account/members/\[memberUserId\]/route.ts:9](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/account/members/%5BmemberUserId%5D/route.ts#L9) | Unresolved result flow for DELETE |
| 20 | `NEXT-HANDLER-001` | [src/app/api/account/members/route.ts:7](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/account/members/route.ts#L7) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [src/app/api/alerts/\[id\]/route.ts:21](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/alerts/%5Bid%5D/route.ts#L21) | Unresolved result flow for PATCH |
| 22 | `NEXT-HANDLER-001` | [src/app/api/alerts/\[id\]/route.ts:35](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/alerts/%5Bid%5D/route.ts#L35) | Unresolved result flow for DELETE |
| 23 | `NEXT-HANDLER-001` | [src/app/api/alerts/mark-all-read/route.ts:11](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/alerts/mark-all-read/route.ts#L11) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [src/app/api/alerts/route.ts:8](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/alerts/route.ts#L8) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...all\]/route.ts:4](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/auth/%5B...all%5D/route.ts#L4) | Unresolved entry POST |
| 27 | `NEXT-HANDLER-001` | [src/app/api/cron/run/route.ts:16](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/cron/run/route.ts#L16) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:6](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/health/route.ts#L6) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/targets/\[id\]/route.ts:28](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/targets/%5Bid%5D/route.ts#L28) | Unresolved result flow for DELETE |
| 30 | `NEXT-HANDLER-001` | [src/app/api/targets/\[id\]/route.ts:64](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/targets/%5Bid%5D/route.ts#L64) | Unresolved result flow for PATCH |
| 31 | `NEXT-HANDLER-001` | [src/app/api/user/ai-models/route.ts:44](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/user/ai-models/route.ts#L44) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [src/app/api/user/ai-models/route.ts:60](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/user/ai-models/route.ts#L60) | Unresolved result flow for POST |
| 33 | `NEXT-HANDLER-001` | [src/app/api/user/context-intro/route.ts:30](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/user/context-intro/route.ts#L30) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [src/app/api/user/notification-destinations/\[id\]/route.ts:48](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/user/notification-destinations/%5Bid%5D/route.ts#L48) | Unresolved result flow for PATCH |
| 35 | `NEXT-HANDLER-001` | [src/app/api/user/notification-destinations/\[id\]/route.ts:161](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/user/notification-destinations/%5Bid%5D/route.ts#L161) | Unresolved result flow for DELETE |
| 36 | `NEXT-HANDLER-001` | [src/app/api/user/notification-destinations/route.ts:37](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/user/notification-destinations/route.ts#L37) | Unresolved result flow for GET |
| 37 | `NEXT-HANDLER-001` | [src/app/api/user/notification-destinations/route.ts:50](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/user/notification-destinations/route.ts#L50) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [src/app/api/user/notification-settings/route.ts:103](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/user/notification-settings/route.ts#L103) | Unresolved result flow for GET |
| 39 | `NEXT-HANDLER-001` | [src/app/api/user/notification-settings/route.ts:149](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/user/notification-settings/route.ts#L149) | Unresolved result flow for PATCH |
| 40 | `NEXT-HANDLER-001` | [src/app/api/user/notification-settings/test/route.ts:33](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/user/notification-settings/test/route.ts#L33) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [src/app/api/websites/\[id\]/route.ts:14](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/websites/%5Bid%5D/route.ts#L14) | Unresolved result flow for GET |
| 42 | `NEXT-HANDLER-001` | [src/app/api/websites/\[id\]/route.ts:39](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/websites/%5Bid%5D/route.ts#L39) | Unresolved result flow for PATCH |
| 43 | `NEXT-HANDLER-001` | [src/app/api/websites/\[id\]/route.ts:87](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/websites/%5Bid%5D/route.ts#L87) | Unresolved result flow for DELETE |
| 44 | `NEXT-HANDLER-001` | [src/app/api/websites/\[id\]/share/route.ts:23](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/websites/%5Bid%5D/share/route.ts#L23) | Unresolved result flow for POST |
| 45 | `NEXT-HANDLER-001` | [src/app/api/websites/\[id\]/share/route.ts:41](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/websites/%5Bid%5D/share/route.ts#L41) | Unresolved result flow for DELETE |
| 46 | `NEXT-HANDLER-001` | [src/app/api/websites/\[id\]/targets/route.ts:73](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/websites/%5Bid%5D/targets/route.ts#L73) | Unresolved result flow for POST |
| 47 | `NEXT-HANDLER-001` | [src/app/api/websites/route.ts:20](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/websites/route.ts#L20) | Unresolved result flow for GET |
| 48 | `NEXT-HANDLER-001` | [src/app/api/websites/route.ts:52](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/api/websites/route.ts#L52) | Unresolved result flow for POST |
| 49 | `NEXT-LINK-001` | [src/components/mobile-nav.tsx:97](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/components/mobile-nav.tsx#L97) | Cannot verify next/link#default href, as |
| 50 | `NEXT-LINK-001` | [src/components/top-nav.tsx:41](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/components/top-nav.tsx#L41) | Cannot verify next/link#default href, as |
| 51 | `NEXT-RSC-001` | [src/app/dashboard/alerts/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/alerts/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-RSC-001` | [src/app/dashboard/layout.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/layout.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-RSC-001` | [src/app/dashboard/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/page.tsx#L1) | Unresolved nested view calls |
| 54 | `NEXT-RSC-001` | [src/app/dashboard/settings/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/settings/page.tsx#L1) | Unresolved nested view calls |
| 55 | `NEXT-RSC-001` | [src/app/dashboard/websites/\[id\]/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/websites/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-RSC-001` | [src/app/invite/\[token\]/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/invite/%5Btoken%5D/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-RSC-001` | [src/app/onboarding/context-dev/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/onboarding/context-dev/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/page.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-RSC-001` | [src/app/share/\[token\]/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/share/%5Btoken%5D/page.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-RSC-001` | [src/app/sign-in/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-RSC-001` | [src/app/sign-up/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/sign-up/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-SCRIPT-001` | [src/app/dashboard/websites/\[id\]/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/dashboard/websites/%5Bid%5D/page.tsx#L1) | Unsupported view flow |
| 63 | `NEXT-SCRIPT-001` | [src/app/share/\[token\]/page.tsx:1](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/app/share/%5Btoken%5D/page.tsx#L1) | Unsupported view flow |
| 64 | `REACT-DOM-003` | [src/components/ai-model-search-select.tsx:240](https://github.com/context-dot-dev/webdog/blob/4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2/src/components/ai-model-search-select.tsx#L240) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.18 | 0 | 149 | 61 | 721 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 99 |
| `react` | 19.0.0 | 0 | 64 | 0 | 0 |
| `pg` | 8.21.0 | 0 | 33 | 0 | 4 |
| `drizzle-orm` | 0.45.2 | 0 | 13 | 0 | 0 |
| `ai` | 6.0.193 | 0 | 0 | 0 | 5 |
| `better-auth` | 1.6.13 | 0 | 1 | 2 | 0 |
| `react-dom` | 19.0.0 | 0 | 0 | 1 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **260** | **64** | **829** |

<details>
<summary>Results by rule (55 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 0 | 0 | 1 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 2 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 2 |
| [`BETTER-AUTH-003`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/auth/base.ts#L14-L38) | 0 | 1 | 0 | 0 |
| [`BETTER-AUTH-004`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/create-context.ts#L62-L76) | 0 | 0 | 1 | 0 |
| [`BETTER-AUTH-005`](https://github.com/better-auth/better-auth/blob/4428f08025f4183537a6c29fc924d994a9f974a1/packages/better-auth/src/context/secret-utils.ts#L49-L53) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 12 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 283 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 33 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 283 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 26 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 11 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 7 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 35 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 4 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 35 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 23 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 13 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 70 | 11 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 35 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 36 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 2 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 4 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 4 | 0 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 0 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 0 | 4 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 4 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 4 | 0 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 4 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 23 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 35 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 0 | 0 | 12 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 0 | 0 | 3 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 0 | 0 | 3 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 20 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 3 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 57 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `ai` 6.0.193 (rules cover 7.x), `tailwindcss` 3.4.19 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/gateway`, `@ai-sdk/openai`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `autoprefixer`, `context.dev`, `dotenv`, `drizzle-kit`, `eslint`, `eslint-config-next`, `node-cron`, `postcss`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/context-dot-dev/webdog.git
cd webdog
git checkout 4fd062dd3eb5fed38e6aa65ae495fec59dbcf0b2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
