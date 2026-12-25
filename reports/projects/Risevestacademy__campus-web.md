# Risevestacademy/campus-web

The scan reported no problems. 117 of the 7,614 checks stayed open.

| | |
|---|---|
| Project | [Risevestacademy/campus-web](https://github.com/Risevestacademy/campus-web) |
| Commit | [`d8d6952`](https://github.com/Risevestacademy/campus-web/tree/d8d6952adf82d1d3a34f75f6f2d208c0f0564230) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,212 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 7,614 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,627 | The code follows the rule |
| Open | 117 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4,870 | The rule does not concern this place or the installed version |
| **Total** | **7,614** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Risevestacademy__campus-web.csv.gz](Risevestacademy__campus-web.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 62 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 36 | It comes from other components or from a condition. |
| An export or result cannot be read | 15 | Another function builds it. |
| The code may not run | 4 | It depends on a condition that the source does not settle. |
| **Total** | **117** | |

<details>
<summary>All 117 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [core/analytics/scrub.ts:9](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/core/analytics/scrub.ts#L9) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [core/analytics/scrub.ts:32](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/core/analytics/scrub.ts#L32) | Conditional module reachability |
| 3 | `NEXT-CACHE-001` | [core/analytics/scrub.ts:9](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/core/analytics/scrub.ts#L9) | Conditional module reachability |
| 4 | `NEXT-CACHE-001` | [core/analytics/scrub.ts:32](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/core/analytics/scrub.ts#L32) | Conditional module reachability |
| 5 | `NEXT-FETCH-001` | [app/(auth)/(side)/invitation/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/%28auth%29/%28side%29/invitation/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [app/(auth)/(side)/preview/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/%28auth%29/%28side%29/preview/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [app/(auth)/(side)/sign-in/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/%28auth%29/%28side%29/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [app/(auth)/session/refresh/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/%28auth%29/session/refresh/page.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-FETCH-001` | [app/campus/\[id\]/(active-campus)/layout.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28active-campus%29/layout.tsx#L1) | Unresolved nested view calls |
| 10 | `NEXT-FETCH-001` | [app/campus/\[id\]/(active-campus)/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28active-campus%29/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [app/campus/\[id\]/(administration)/feedback/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/feedback/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [app/campus/\[id\]/(administration)/invites/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/invites/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-FETCH-001` | [app/campus/\[id\]/(administration)/layout.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/layout.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [app/campus/\[id\]/(administration)/people/\[userId\]/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/people/%5BuserId%5D/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [app/campus/\[id\]/(administration)/people/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/people/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-FETCH-001` | [app/campus/\[id\]/(administration)/tracks/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/tracks/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-FETCH-001` | [app/campus/\[id\]/(calendar)/calendar/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28calendar%29/calendar/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-FETCH-001` | [app/campus/\[id\]/(calendar)/layout.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28calendar%29/layout.tsx#L1) | Unresolved nested view calls |
| 19 | `NEXT-FETCH-001` | [app/campus/\[id\]/join/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/join/page.tsx#L1) | Unresolved nested view calls |
| 20 | `NEXT-FETCH-001` | [app/campus/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [app/join/\[code\]/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/join/%5Bcode%5D/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [app/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/page.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:15](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L15) | Unresolved entry DELETE |
| 24 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:16](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L16) | Unresolved entry GET |
| 25 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:17](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L17) | Unresolved entry HEAD |
| 26 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:18](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L18) | Unresolved entry OPTIONS |
| 27 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:19](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L19) | Unresolved entry PATCH |
| 28 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:20](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L20) | Unresolved entry POST |
| 29 | `NEXT-HANDLER-001` | [app/api/\[...path\]/route.ts:21](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L21) | Unresolved entry PUT |
| 30 | `NEXT-IMAGE-001` | [app/campus/page.tsx:78](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/page.tsx#L78) | Cannot verify next/image#default width, height |
| 31 | `NEXT-IMAGE-001` | [features/campus/components/campus-shell/campus-rail.tsx:137](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus/components/campus-shell/campus-rail.tsx#L137) | Cannot verify next/image#default width, height |
| 32 | `NEXT-IMAGE-001` | [features/home/sections/cta.tsx:59](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/home/sections/cta.tsx#L59) | Cannot verify next/image#default width, height |
| 33 | `NEXT-IMAGE-001` | [features/home/sections/footer.tsx:28](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/home/sections/footer.tsx#L28) | Cannot verify next/image#default width, height |
| 34 | `NEXT-IMAGE-001` | [features/home/sections/hero/hero-navigation.tsx:17](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/home/sections/hero/hero-navigation.tsx#L17) | Cannot verify next/image#default width, height |
| 35 | `NEXT-IMAGE-001` | [features/home/themed-image.tsx:18](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/home/themed-image.tsx#L18) | Cannot verify next/image#default width, height |
| 36 | `NEXT-IMAGE-001` | [features/home/themed-image.tsx:24](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/home/themed-image.tsx#L24) | Cannot verify next/image#default width, height |
| 37 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:15](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L15) | Unresolved entry DELETE |
| 38 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:16](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L16) | Unresolved entry GET |
| 39 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:17](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L17) | Unresolved entry HEAD |
| 40 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:18](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L18) | Unresolved entry OPTIONS |
| 41 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:19](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L19) | Unresolved entry PATCH |
| 42 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:20](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L20) | Unresolved entry POST |
| 43 | `NEXT-ISR-001` | [app/api/\[...path\]/route.ts:21](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/api/%5B...path%5D/route.ts#L21) | Unresolved entry PUT |
| 44 | `NEXT-LINK-001` | [features/admin/admin-sidebar.tsx:81](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/admin/admin-sidebar.tsx#L81) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LINK-001` | [features/admin/catalogue/catalogue-presentation.tsx:26](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/admin/catalogue/catalogue-presentation.tsx#L26) | Cannot verify next/link#default href, as |
| 46 | `NEXT-LINK-001` | [features/admin/catalogue/catalogue-presentation.tsx:37](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/admin/catalogue/catalogue-presentation.tsx#L37) | Cannot verify next/link#default href, as |
| 47 | `NEXT-LINK-001` | [features/admin/catalogue/catalogue-presentation.tsx:58](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/admin/catalogue/catalogue-presentation.tsx#L58) | Cannot verify next/link#default href, as |
| 48 | `NEXT-LINK-001` | [features/admin/feedback/components/feedback-administration.tsx:59](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/admin/feedback/components/feedback-administration.tsx#L59) | Cannot verify next/link#default href, as |
| 49 | `NEXT-LINK-001` | [features/admin/overview/needs-attention-card.tsx:68](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/admin/overview/needs-attention-card.tsx#L68) | Cannot verify next/link#default href, as |
| 50 | `NEXT-LINK-001` | [features/campus/components/campus-shell/campus-rail.tsx:51](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus/components/campus-shell/campus-rail.tsx#L51) | Cannot verify next/link#default href, as |
| 51 | `NEXT-LINK-001` | [features/home/sections/footer.tsx:41](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/home/sections/footer.tsx#L41) | Cannot verify next/link#default href, as |
| 52 | `NEXT-LINK-001` | [features/home/sections/hero/hero-mobile-menu.tsx:48](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/home/sections/hero/hero-mobile-menu.tsx#L48) | Cannot verify next/link#default href, as |
| 53 | `NEXT-LINK-001` | [features/home/sections/hero/hero-navigation.tsx:28](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/home/sections/hero/hero-navigation.tsx#L28) | Cannot verify next/link#default href, as |
| 54 | `NEXT-LINK-001` | [shared/ui/catalogue-card-link.tsx:29](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/shared/ui/catalogue-card-link.tsx#L29) | Cannot verify next/link#default href, as |
| 55 | `NEXT-RSC-001` | [app/(auth)/(side)/invitation/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/%28auth%29/%28side%29/invitation/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-RSC-001` | [app/(auth)/(side)/preview/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/%28auth%29/%28side%29/preview/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-RSC-001` | [app/(auth)/(side)/sign-in/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/%28auth%29/%28side%29/sign-in/page.tsx#L1) | Unresolved nested view calls |
| 58 | `NEXT-RSC-001` | [app/(auth)/session/refresh/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/%28auth%29/session/refresh/page.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-RSC-001` | [app/campus/\[id\]/(active-campus)/layout.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28active-campus%29/layout.tsx#L1) | Unresolved nested view calls |
| 60 | `NEXT-RSC-001` | [app/campus/\[id\]/(active-campus)/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28active-campus%29/page.tsx#L1) | Unresolved nested view calls |
| 61 | `NEXT-RSC-001` | [app/campus/\[id\]/(administration)/feedback/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/feedback/page.tsx#L1) | Unresolved nested view calls |
| 62 | `NEXT-RSC-001` | [app/campus/\[id\]/(administration)/invites/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/invites/page.tsx#L1) | Unresolved nested view calls |
| 63 | `NEXT-RSC-001` | [app/campus/\[id\]/(administration)/layout.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/layout.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [app/campus/\[id\]/(administration)/people/\[userId\]/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/people/%5BuserId%5D/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [app/campus/\[id\]/(administration)/people/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/people/page.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-RSC-001` | [app/campus/\[id\]/(administration)/tracks/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28administration%29/tracks/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXT-RSC-001` | [app/campus/\[id\]/(calendar)/calendar/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28calendar%29/calendar/page.tsx#L1) | Unresolved nested view calls |
| 68 | `NEXT-RSC-001` | [app/campus/\[id\]/(calendar)/layout.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/%28calendar%29/layout.tsx#L1) | Unresolved nested view calls |
| 69 | `NEXT-RSC-001` | [app/campus/\[id\]/join/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/%5Bid%5D/join/page.tsx#L1) | Unresolved nested view calls |
| 70 | `NEXT-RSC-001` | [app/campus/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/campus/page.tsx#L1) | Unresolved nested view calls |
| 71 | `NEXT-RSC-001` | [app/join/\[code\]/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/join/%5Bcode%5D/page.tsx#L1) | Unresolved nested view calls |
| 72 | `NEXT-RSC-001` | [app/page.tsx:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/page.tsx#L1) | Unresolved nested view calls |
| 73 | `NEXT-RSC-001` | [core/analytics/consent/use-analytics-consent.ts:1](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/core/analytics/consent/use-analytics-consent.ts#L1) | Client export that may not run |
| 74 | `OPENAPI-FETCH-005` | [core/api/client/create-api-client.ts:19](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/core/api/client/create-api-client.ts#L19) | Cannot verify openapi-fetch#default fetch |
| 75 | `OPENAPI-FETCH-006` | [core/api/client/create-api-client.ts:19](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/core/api/client/create-api-client.ts#L19) | Cannot verify openapi-fetch#default bodySerializer |
| 76 | `OPENAPI-FETCH-007` | [core/api/client/create-api-client.ts:19](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/core/api/client/create-api-client.ts#L19) | Cannot verify openapi-fetch#default querySerializer |
| 77 | `REACT-013` | [features/campus-world/hooks/use-campus-world-status.ts:6](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-world-status.ts#L6) | Unresolved argument of react#useSyncExternalStore |
| 78 | `REACT-013` | [features/campus/services/presence-session/presence-session-provider.tsx:172](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus/services/presence-session/presence-session-provider.tsx#L172) | Unresolved argument of react#useSyncExternalStore |
| 79 | `REACT-013` | [features/campus/services/world-session/world-session-provider.tsx:40](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus/services/world-session/world-session-provider.tsx#L40) | Unresolved argument of react#useSyncExternalStore |
| 80 | `REACT-014` | [features/admin/local-time.tsx:12](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/admin/local-time.tsx#L12) | Unresolved argument of react#useSyncExternalStore |
| 81 | `REACT-014` | [features/campus-world/hooks/use-campus-world-status.ts:6](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-world-status.ts#L6) | Unresolved argument of react#useSyncExternalStore |
| 82 | `REACT-014` | [features/campus/services/presence-session/presence-session-provider.tsx:172](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus/services/presence-session/presence-session-provider.tsx#L172) | Unresolved argument of react#useSyncExternalStore |
| 83 | `REACT-014` | [features/campus/services/world-session/world-session-provider.tsx:40](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus/services/world-session/world-session-provider.tsx#L40) | Unresolved argument of react#useSyncExternalStore |
| 84 | `REACT-016` | [shared/lib/use-mount-effect.ts:6](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/shared/lib/use-mount-effect.ts#L6) | Unresolved argument of react#useEffect |
| 85 | `REACT-DOM-014` | [features/campus-world/components/campus-map-preparation-gate.tsx:141](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/components/campus-map-preparation-gate.tsx#L141) | Unresolved argument of react-dom#preconnect |
| 86 | `TQ-QUERY-002` | [app/providers.tsx:18](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/app/providers.tsx#L18) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 87 | `TQ-QUERY-002` | [features/calendar/components/calendar-page.test.tsx:81](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/calendar/components/calendar-page.test.tsx#L81) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 88 | `TQ-QUERY-002` | [features/campus-world/components/campus-map-preparation-gate.test.tsx:45](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/components/campus-map-preparation-gate.test.tsx#L45) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 89 | `TQ-QUERY-002` | [features/campus-world/components/campus-world.stories.tsx:91](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/components/campus-world.stories.tsx#L91) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 90 | `TQ-QUERY-002` | [features/campus-world/components/campus-world.stories.tsx:218](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/components/campus-world.stories.tsx#L218) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 91 | `TQ-QUERY-002` | [tests/evals/campus-world.eval.test.tsx:137](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/tests/evals/campus-world.eval.test.tsx#L137) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 92 | `TQ-QUERY-006` | [features/admin/maps/hooks/use-space-grants.ts:25](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/admin/maps/hooks/use-space-grants.ts#L25) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 93 | `TQ-QUERY-006` | [features/campus-world/hooks/use-campus-map-preparation.ts:41](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L41) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 94 | `TQ-QUERY-006` | [features/campus-world/hooks/use-campus-map-preparation.ts:88](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L88) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 95 | `TQ-QUERY-006` | [features/campus-world/hooks/use-campus-map-preparation.ts:114](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L114) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 96 | `TQ-QUERY-006` | [features/profile/hooks/use-member-profile.ts:16](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/profile/hooks/use-member-profile.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 97 | `TQ-QUERY-006` | [features/profile/hooks/use-own-profile.ts:14](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/profile/hooks/use-own-profile.ts#L14) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 98 | `TQ-QUERY-012` | [features/calendar/hooks/use-calendar-events.ts:38](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/calendar/hooks/use-calendar-events.ts#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 99 | `TQ-QUERY-012` | [features/calendar/hooks/use-linkable-spaces.ts:12](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/calendar/hooks/use-linkable-spaces.ts#L12) | Cannot verify @tanstack/react-query#useQuery enabled |
| 100 | `TQ-QUERY-012` | [features/campus-world/hooks/use-campus-map-preparation.ts:88](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L88) | Cannot verify @tanstack/react-query#useQuery enabled |
| 101 | `TQ-QUERY-012` | [features/campus-world/hooks/use-campus-map-preparation.ts:114](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L114) | Cannot verify @tanstack/react-query#useQuery enabled |
| 102 | `TQ-QUERY-013` | [features/admin/maps/components/map-workspace.stories.tsx:45](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/admin/maps/components/map-workspace.stories.tsx#L45) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 103 | `TQ-QUERY-013` | [features/auth/components/log-out-button.stories.tsx:12](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/auth/components/log-out-button.stories.tsx#L12) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 104 | `TQ-QUERY-013` | [features/calendar/components/new-room-link-dialog.stories.tsx:14](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/calendar/components/new-room-link-dialog.stories.tsx#L14) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 105 | `TQ-QUERY-013` | [features/campus-world/components/campus-map-preparation-gate.test.tsx:40](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/components/campus-map-preparation-gate.test.tsx#L40) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 106 | `TQ-QUERY-013` | [features/campus/components/connection-check.test.tsx:21](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus/components/connection-check.test.tsx#L21) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 107 | `TQ-QUERY-013` | [tests/fixtures/query-client.tsx:6](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/tests/fixtures/query-client.tsx#L6) | Cannot verify @tanstack/react-query#QueryClient queryCache, mutationCache, defaultOptions |
| 108 | `TQ-QUERY-014` | [features/campus-world/hooks/use-campus-map-preparation.ts:88](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L88) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 109 | `TQ-QUERY-014` | [features/campus-world/hooks/use-campus-map-preparation.ts:114](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L114) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 110 | `TQ-QUERY-015` | [features/campus-world/hooks/use-campus-map-preparation.ts:88](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L88) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 111 | `TQ-QUERY-015` | [features/campus-world/hooks/use-campus-map-preparation.ts:114](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L114) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 112 | `TQ-QUERY-016` | [features/campus-world/hooks/use-campus-map-preparation.ts:88](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L88) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 113 | `TQ-QUERY-016` | [features/campus-world/hooks/use-campus-map-preparation.ts:114](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L114) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 114 | `TQ-QUERY-017` | [features/campus-world/hooks/use-campus-map-preparation.ts:88](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L88) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 115 | `TQ-QUERY-017` | [features/campus-world/hooks/use-campus-map-preparation.ts:114](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L114) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 116 | `TQ-QUERY-019` | [features/campus-world/hooks/use-campus-map-preparation.ts:88](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L88) | Cannot verify @tanstack/react-query#useQuery isDataEqual |
| 117 | `TQ-QUERY-019` | [features/campus-world/hooks/use-campus-map-preparation.ts:114](https://github.com/Risevestacademy/campus-web/blob/d8d6952adf82d1d3a34f75f6f2d208c0f0564230/features/campus-world/hooks/use-campus-map-preparation.ts#L114) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.6 | 0 | 343 | 73 | 3,876 |
| `@testing-library/react` | 16.3.3 | 0 | 1,379 | 0 | 297 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 695 |
| `zod` | 4.5.4 | 0 | 621 | 0 | 0 |
| `@tanstack/react-query` | 5.102.8 | 0 | 143 | 32 | 0 |
| `react` | 19.2.4 | 0 | 90 | 8 | 0 |
| `zustand` | 5.0.15 | 0 | 34 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 10 | 3 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `react-dom` | 19.2.4 | 0 | 1 | 1 | 0 |
| `vite` | 8.2.2 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,627** | **117** | **4,870** |

<details>
<summary>Results by rule (96 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 2 | 1,877 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 19 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 2 | 1,877 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 52 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 18 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 6 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 7 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 7 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 7 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 41 | 11 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 26 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 239 | 19 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 7 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 27 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 25 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 9 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 22 | 3 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 21 | 4 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 13 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 21 | 0 | 0 |
| [`REACT-DOM-014`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L75) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-022`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOMFloat.js#L58-L76) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 247 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 50 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 248 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 50 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 1 | 0 | 247 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 1 | 0 | 49 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 142 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 302 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 39 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 248 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 50 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 11 | 6 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 7 | 6 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 8 | 4 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 13 | 6 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 2 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 20 | 2 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 2 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 2 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 17 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 11 | 2 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 42 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 271 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 127 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 190 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 64 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 2 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 214 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 63 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 49 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 283 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 20 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 5 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 52 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@commitlint/cli`, `@commitlint/config-conventional`, `@next/eslint-plugin-next`, `@phosphor-icons/react`, `@playwright/test`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/nextjs-vite`, `@tailwindcss/postcss`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `campus-world-map`, `class-variance-authority`, `cn`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-boundaries`, `eslint-plugin-react-hooks`, `eslint-plugin-simple-import-sort`, `eslint-plugin-storybook`, `eslint-plugin-unicorn`, `eslint-plugin-unused-imports`, `husky`, `jsdom`, `kaplay`, `lint-staged`, `livekit-client`, `motion`, `msw`, `openapi-typescript`, `posthog-js`, `posthog-node`, `prettier`, `prettier-plugin-tailwindcss`, `railway`, `react-easy-crop`, `server-only`, `shadcn`, `storybook`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Risevestacademy/campus-web.git
cd campus-web
git checkout d8d6952adf82d1d3a34f75f6f2d208c0f0564230
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
