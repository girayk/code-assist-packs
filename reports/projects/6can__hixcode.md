# 6can/hixcode

The scan reported no problems. 126 of the 1,133 checks stayed open.

| | |
|---|---|
| Project | [6can/hixcode](https://github.com/6can/hixcode) |
| Commit | [`d415dc0`](https://github.com/6can/hixcode/tree/d415dc0495711472051fb97d5308845596da890c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 111 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,133 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 298 | The code follows the rule |
| Open | 126 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 709 | The rule does not concern this place or the installed version |
| **Total** | **1,133** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [6can__hixcode.csv](6can__hixcode.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The code may not run | 38 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 33 | Another function builds it. |
| The call cannot be followed | 29 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **126** | |

<details>
<summary>All 126 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/components/Navbar/NavbarMenu.tsx:73](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Navbar/NavbarMenu.tsx#L73) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/components/Navbar/ProfileButton.tsx:168](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Navbar/ProfileButton.tsx#L168) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [src/components/Navbar/SignInButton.tsx:7](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Navbar/SignInButton.tsx#L7) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [src/components/NotificationPopover/notificationpopover.tsx:123](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/NotificationPopover/notificationpopover.tsx#L123) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/components/SearchComponent/search-component.tsx:70](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/SearchComponent/search-component.tsx#L70) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:130](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L130) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:131](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L131) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:132](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L132) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:133](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L133) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:134](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L134) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:135](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L135) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:136](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L136) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:137](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L137) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:138](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L138) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:139](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L139) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [src/components/ui/alert-dialog.tsx:140](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L140) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [src/components/ui/popover.tsx:31](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/popover.tsx#L31) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [src/components/ui/popover.tsx:31](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/popover.tsx#L31) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [src/components/ui/popover.tsx:31](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/popover.tsx#L31) | Conditional module reachability |
| 20 | `NEXT-CACHE-001` | [src/components/Navbar/NavbarMenu.tsx:73](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Navbar/NavbarMenu.tsx#L73) | Conditional module reachability |
| 21 | `NEXT-CACHE-001` | [src/components/Navbar/ProfileButton.tsx:168](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Navbar/ProfileButton.tsx#L168) | Conditional module reachability |
| 22 | `NEXT-CACHE-001` | [src/components/Navbar/SignInButton.tsx:7](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Navbar/SignInButton.tsx#L7) | Conditional module reachability |
| 23 | `NEXT-CACHE-001` | [src/components/NotificationPopover/notificationpopover.tsx:123](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/NotificationPopover/notificationpopover.tsx#L123) | Conditional module reachability |
| 24 | `NEXT-CACHE-001` | [src/components/SearchComponent/search-component.tsx:70](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/SearchComponent/search-component.tsx#L70) | Conditional module reachability |
| 25 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:130](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L130) | Conditional module reachability |
| 26 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:131](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L131) | Conditional module reachability |
| 27 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:132](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L132) | Conditional module reachability |
| 28 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:133](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L133) | Conditional module reachability |
| 29 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:134](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L134) | Conditional module reachability |
| 30 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:135](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L135) | Conditional module reachability |
| 31 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:136](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L136) | Conditional module reachability |
| 32 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:137](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L137) | Conditional module reachability |
| 33 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:138](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L138) | Conditional module reachability |
| 34 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:139](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L139) | Conditional module reachability |
| 35 | `NEXT-CACHE-001` | [src/components/ui/alert-dialog.tsx:140](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/alert-dialog.tsx#L140) | Conditional module reachability |
| 36 | `NEXT-CACHE-001` | [src/components/ui/popover.tsx:31](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/popover.tsx#L31) | Conditional module reachability |
| 37 | `NEXT-CACHE-001` | [src/components/ui/popover.tsx:31](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/popover.tsx#L31) | Conditional module reachability |
| 38 | `NEXT-CACHE-001` | [src/components/ui/popover.tsx:31](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/popover.tsx#L31) | Conditional module reachability |
| 39 | `NEXT-FETCH-001` | [src/app/\[username\]/page.tsx:1](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry GET |
| 42 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry POST |
| 43 | `NEXT-HANDLER-001` | [src/app/api/badges/route.ts:4](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/badges/route.ts#L4) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [src/app/api/badges/route.ts:18](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/badges/route.ts#L18) | Unresolved result flow for PUT |
| 45 | `NEXT-HANDLER-001` | [src/app/api/badges/route.ts:34](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/badges/route.ts#L34) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/check-badges/route.ts:4](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/check-badges/route.ts#L4) | Unresolved result flow for POST |
| 47 | `NEXT-HANDLER-001` | [src/app/api/github-repos/route.ts:5](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/github-repos/route.ts#L5) | Unresolved result flow for GET |
| 48 | `NEXT-HANDLER-001` | [src/app/api/notifications/mark-all-read/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/notifications/mark-all-read/route.ts#L6) | Unresolved result flow for POST |
| 49 | `NEXT-HANDLER-001` | [src/app/api/notifications/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/notifications/route.ts#L6) | Unresolved result flow for GET |
| 50 | `NEXT-HANDLER-001` | [src/app/api/notifications/route.ts:31](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/notifications/route.ts#L31) | Unresolved result flow for POST |
| 51 | `NEXT-HANDLER-001` | [src/app/api/profile/route.ts:8](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/profile/route.ts#L8) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [src/app/api/profile/route.ts:24](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/profile/route.ts#L24) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [src/app/api/projects/\[projectId\]/pin/route.ts:8](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/projects/%5BprojectId%5D/pin/route.ts#L8) | Unresolved result flow for POST |
| 54 | `NEXT-HANDLER-001` | [src/app/api/remove-project/route.ts:8](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/remove-project/route.ts#L8) | Unresolved result flow for POST |
| 55 | `NEXT-HANDLER-001` | [src/app/api/save-projects/route.ts:55](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/save-projects/route.ts#L55) | Unresolved result flow for POST |
| 56 | `NEXT-HANDLER-001` | [src/app/api/search/route.ts:4](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/search/route.ts#L4) | Unresolved result flow for GET |
| 57 | `NEXT-HANDLER-001` | [src/app/api/update-all-projects/route.ts:10](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/update-all-projects/route.ts#L10) | Unresolved result flow for POST |
| 58 | `NEXT-HANDLER-001` | [src/app/api/update-profile/route.ts:10](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/update-profile/route.ts#L10) | Unresolved result flow for POST |
| 59 | `NEXT-HANDLER-001` | [src/app/api/update-project/\[projectId\]/route.ts:10](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/update-project/%5BprojectId%5D/route.ts#L10) | Unresolved result flow for POST |
| 60 | `NEXT-HANDLER-001` | [src/app/api/user-projects/\[projectId\]/comments/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/comments/route.ts#L6) | Unresolved result flow for POST |
| 61 | `NEXT-HANDLER-001` | [src/app/api/user-projects/\[projectId\]/comments/route.ts:72](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/comments/route.ts#L72) | Unresolved result flow for GET |
| 62 | `NEXT-HANDLER-001` | [src/app/api/user-projects/\[projectId\]/contributors/route.ts:4](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/contributors/route.ts#L4) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [src/app/api/user-projects/\[projectId\]/reaction/route.ts:7](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/reaction/route.ts#L7) | Unresolved result flow for POST |
| 64 | `NEXT-HANDLER-001` | [src/app/api/user-projects/\[projectId\]/route.ts:8](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/route.ts#L8) | Unresolved result flow for GET |
| 65 | `NEXT-HANDLER-001` | [src/app/api/user-projects/\[projectId\]/route.ts:49](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/route.ts#L49) | Unresolved result flow for PATCH |
| 66 | `NEXT-HANDLER-001` | [src/app/api/user-projects/\[projectId\]/view/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/view/route.ts#L6) | Unresolved result flow for POST |
| 67 | `NEXT-HANDLER-001` | [src/app/api/user-projects/last-updated/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/last-updated/route.ts#L6) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [src/app/api/user-projects/route.ts:8](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/route.ts#L8) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [src/app/api/user-projects/route.ts:40](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/route.ts#L40) | Unresolved result flow for POST |
| 70 | `NEXT-HANDLER-001` | [src/app/api/user/\[username\]/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user/%5Busername%5D/route.ts#L6) | Unresolved result flow for GET |
| 71 | `NEXT-HANDLER-001` | [src/app/api/user/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user/route.ts#L6) | Unresolved result flow for GET |
| 72 | `NEXT-IMAGE-001` | [src/app/projects/ProjectsContent.tsx:173](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/projects/ProjectsContent.tsx#L173) | Cannot verify next/image#default width, height |
| 73 | `NEXT-IMAGE-001` | [src/app/search/page.tsx:70](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/search/page.tsx#L70) | Cannot verify next/image#default width, height |
| 74 | `NEXT-IMAGE-001` | [src/app/search/page.tsx:89](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/search/page.tsx#L89) | Cannot verify next/image#default width, height |
| 75 | `NEXT-IMAGE-001` | [src/app/search/page.tsx:124](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/search/page.tsx#L124) | Cannot verify next/image#default width, height |
| 76 | `NEXT-IMAGE-001` | [src/app/search/page.tsx:141](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/search/page.tsx#L141) | Cannot verify next/image#default width, height |
| 77 | `NEXT-IMAGE-001` | [src/app/upload/page.tsx:424](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/upload/page.tsx#L424) | Cannot verify next/image#default width, height |
| 78 | `NEXT-IMAGE-001` | [src/components/Contributors/contributors.tsx:36](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Contributors/contributors.tsx#L36) | Cannot verify next/image#default width, height |
| 79 | `NEXT-IMAGE-001` | [src/components/Navbar/ProfileButton.tsx:107](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Navbar/ProfileButton.tsx#L107) | Cannot verify next/image#default width, height |
| 80 | `NEXT-IMAGE-001` | [src/components/Navbar/ProfileButton.tsx:118](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Navbar/ProfileButton.tsx#L118) | Cannot verify next/image#default width, height |
| 81 | `NEXT-IMAGE-001` | [src/components/PopularProjects/popular-projects.tsx:84](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/PopularProjects/popular-projects.tsx#L84) | Cannot verify next/image#default width, height |
| 82 | `NEXT-IMAGE-001` | [src/components/Profile/Profile.tsx:237](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Profile/Profile.tsx#L237) | Cannot verify next/image#default width, height |
| 83 | `NEXT-IMAGE-001` | [src/components/Profile/Profile.tsx:259](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Profile/Profile.tsx#L259) | Cannot verify next/image#default width, height |
| 84 | `NEXT-IMAGE-001` | [src/components/RecentProjects/recent-projects.tsx:113](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/RecentProjects/recent-projects.tsx#L113) | Cannot verify next/image#default width, height |
| 85 | `NEXT-IMAGE-001` | [src/components/Settings/profile-settings.tsx:152](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Settings/profile-settings.tsx#L152) | Cannot verify next/image#default width, height |
| 86 | `NEXT-IMAGE-001` | [src/components/Settings/settings-sidebar.tsx:35](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Settings/settings-sidebar.tsx#L35) | Cannot verify next/image#default width, height |
| 87 | `NEXT-IMAGE-001` | [src/components/ui/animated-tooltip.tsx:80](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/ui/animated-tooltip.tsx#L80) | Cannot verify next/image#default width, height |
| 88 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry GET |
| 89 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry POST |
| 90 | `NEXT-ISR-001` | [src/app/api/badges/route.ts:4](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/badges/route.ts#L4) | Unresolved invocation target |
| 91 | `NEXT-ISR-001` | [src/app/api/badges/route.ts:18](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/badges/route.ts#L18) | Unresolved invocation target |
| 92 | `NEXT-ISR-001` | [src/app/api/badges/route.ts:34](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/badges/route.ts#L34) | Unresolved invocation target |
| 93 | `NEXT-ISR-001` | [src/app/api/check-badges/route.ts:4](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/check-badges/route.ts#L4) | Unresolved invocation target |
| 94 | `NEXT-ISR-001` | [src/app/api/github-repos/route.ts:5](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/github-repos/route.ts#L5) | Unresolved invocation target |
| 95 | `NEXT-ISR-001` | [src/app/api/notifications/mark-all-read/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/notifications/mark-all-read/route.ts#L6) | Unresolved invocation target |
| 96 | `NEXT-ISR-001` | [src/app/api/notifications/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/notifications/route.ts#L6) | Unresolved invocation target |
| 97 | `NEXT-ISR-001` | [src/app/api/notifications/route.ts:31](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/notifications/route.ts#L31) | Unresolved invocation target |
| 98 | `NEXT-ISR-001` | [src/app/api/profile/route.ts:8](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/profile/route.ts#L8) | Unresolved invocation target |
| 99 | `NEXT-ISR-001` | [src/app/api/profile/route.ts:24](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/profile/route.ts#L24) | Unresolved invocation target |
| 100 | `NEXT-ISR-001` | [src/app/api/projects/\[projectId\]/pin/route.ts:8](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/projects/%5BprojectId%5D/pin/route.ts#L8) | Unsupported invocation path |
| 101 | `NEXT-ISR-001` | [src/app/api/remove-project/route.ts:8](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/remove-project/route.ts#L8) | Unsupported invocation path |
| 102 | `NEXT-ISR-001` | [src/app/api/save-projects/route.ts:55](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/save-projects/route.ts#L55) | Unsupported invocation path |
| 103 | `NEXT-ISR-001` | [src/app/api/search/route.ts:4](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/search/route.ts#L4) | Unsupported invocation path |
| 104 | `NEXT-ISR-001` | [src/app/api/update-all-projects/route.ts:10](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/update-all-projects/route.ts#L10) | Unsupported invocation path |
| 105 | `NEXT-ISR-001` | [src/app/api/update-profile/route.ts:10](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/update-profile/route.ts#L10) | Unresolved invocation target |
| 106 | `NEXT-ISR-001` | [src/app/api/update-project/\[projectId\]/route.ts:10](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/update-project/%5BprojectId%5D/route.ts#L10) | Unsupported invocation path |
| 107 | `NEXT-ISR-001` | [src/app/api/user-projects/\[projectId\]/comments/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/comments/route.ts#L6) | Unresolved invocation target |
| 108 | `NEXT-ISR-001` | [src/app/api/user-projects/\[projectId\]/comments/route.ts:72](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/comments/route.ts#L72) | Unresolved invocation target |
| 109 | `NEXT-ISR-001` | [src/app/api/user-projects/\[projectId\]/contributors/route.ts:4](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/contributors/route.ts#L4) | Unsupported invocation path |
| 110 | `NEXT-ISR-001` | [src/app/api/user-projects/\[projectId\]/reaction/route.ts:7](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/reaction/route.ts#L7) | Unresolved invocation target |
| 111 | `NEXT-ISR-001` | [src/app/api/user-projects/\[projectId\]/route.ts:8](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/route.ts#L8) | Unsupported invocation path |
| 112 | `NEXT-ISR-001` | [src/app/api/user-projects/\[projectId\]/route.ts:49](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/route.ts#L49) | Unsupported invocation path |
| 113 | `NEXT-ISR-001` | [src/app/api/user-projects/\[projectId\]/view/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/%5BprojectId%5D/view/route.ts#L6) | Unresolved invocation target |
| 114 | `NEXT-ISR-001` | [src/app/api/user-projects/last-updated/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/last-updated/route.ts#L6) | Unsupported invocation path |
| 115 | `NEXT-ISR-001` | [src/app/api/user-projects/route.ts:8](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/route.ts#L8) | Unresolved invocation target |
| 116 | `NEXT-ISR-001` | [src/app/api/user-projects/route.ts:40](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user-projects/route.ts#L40) | Unresolved invocation target |
| 117 | `NEXT-ISR-001` | [src/app/api/user/\[username\]/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user/%5Busername%5D/route.ts#L6) | Unsupported invocation path |
| 118 | `NEXT-ISR-001` | [src/app/api/user/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/user/route.ts#L6) | Unresolved invocation target |
| 119 | `NEXT-LINK-001` | [src/app/projects/\[projectId\]/page.tsx:433](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/projects/%5BprojectId%5D/page.tsx#L433) | Cannot verify next/link#default href, as |
| 120 | `NEXT-LINK-001` | [src/components/Contributors/contributors.tsx:44](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/Contributors/contributors.tsx#L44) | Cannot verify next/link#default href, as |
| 121 | `NEXT-RSC-001` | [src/app/\[username\]/page.tsx:1](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/%5Busername%5D/page.tsx#L1) | Unresolved nested view calls |
| 122 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 123 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 124 | `NEXTAUTH-003` | [src/app/api/github-repos/route.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/app/api/github-repos/route.ts#L6) | Cannot verify next-auth/jwt#getToken req |
| 125 | `NEXTAUTH-003` | [src/proxy.ts:6](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/proxy.ts#L6) | Cannot verify next-auth/jwt#getToken req |
| 126 | `REACT-020` | [src/components/animated-background.tsx:51](https://github.com/6can/hixcode/blob/d415dc0495711472051fb97d5308845596da890c/src/components/animated-background.tsx#L51) | Unresolved argument of react#Children.map |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.9 | 0 | 101 | 122 | 606 |
| `react` | 19.2.7 | 0 | 175 | 1 | 0 |
| `@prisma/client` | 6.19.3 | 0 | 0 | 0 | 99 |
| `next-auth` | 4.24.14 | 0 | 18 | 3 | 0 |
| `axios` | 1.18.1 | 0 | 4 | 0 | 4 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **298** | **126** | **709** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 19 | 256 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 30 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 19 | 256 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 2 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 31 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 16 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 31 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 15 | 2 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 8 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 28 | 2 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 31 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 31 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 7 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 2 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 2 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 16 | 0 | 0 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 14 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 14 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 14 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 14 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 14 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 14 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 14 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 116 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 26 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 30 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.19.3 (rules cover 7.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 51 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@next-auth/prisma-adapter`, `@octokit/rest`, `@octokit/types`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `clsx`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `framer-motion`, `lucide-react`, `next-themes`, `octokit`, `postcss`, `prisma`, `react-icons`, `simplex-noise`, `sonner`, `tailwind-merge`, `tailwindcss-animate`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/6can/hixcode.git
cd hixcode
git checkout d415dc0495711472051fb97d5308845596da890c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
