# youssef509/Platinum-Drive

The scan reported 1 warning. Nobody has reviewed the warning yet.

| | |
|---|---|
| Project | [youssef509/Platinum-Drive](https://github.com/youssef509/Platinum-Drive) |
| Commit | [`c2b56bc`](https://github.com/youssef509/Platinum-Drive/tree/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 199 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,637 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 432 | The code follows the rule |
| Open | 164 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,040 | The rule does not concern this place or the installed version |
| **Total** | **1,637** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [youssef509__Platinum-Drive.csv](youssef509__Platinum-Drive.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `CLERK-NEXT-005`, 1 place

| | |
|---|---|
| Rule | `CLERK-NEXT-005` ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42)) |
| Severity | Warning |
| Library | `@clerk/nextjs` 7.0.7 |
| Review | Not reviewed |

**Problem.** createRouteMatcher() is deprecated since 7.5.14: it emits a deprecation warning and middleware-based path matching can diverge from how Next.js routes requests.

**Fix.** Move the auth check into each page, layout, Route Handler or Server Action that accesses protected data.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 72 | Another function builds it. |
| The call cannot be followed | 72 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The code may not run | 12 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 5 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **164** | |

<details>
<summary>All 164 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/app/admin/admin-dashboard.tsx:60](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/admin/admin-dashboard.tsx#L60) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [src/app/admin/file-types-management.tsx:65](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/admin/file-types-management.tsx#L65) | Conditional module reachability |
| 3 | `NEXT-ACTION-001` | [src/app/admin/system-settings.tsx:77](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/admin/system-settings.tsx#L77) | Conditional module reachability |
| 4 | `NEXT-ACTION-001` | [src/app/admin/users-management.tsx:65](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/admin/users-management.tsx#L65) | Conditional module reachability |
| 5 | `NEXT-ACTION-001` | [src/components/layout/client-layout.tsx:20](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/components/layout/client-layout.tsx#L20) | Conditional module reachability |
| 6 | `NEXT-ACTION-001` | [src/components/ui/textarea.tsx:18](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/components/ui/textarea.tsx#L18) | Conditional module reachability |
| 7 | `NEXT-CACHE-001` | [src/app/admin/admin-dashboard.tsx:60](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/admin/admin-dashboard.tsx#L60) | Conditional module reachability |
| 8 | `NEXT-CACHE-001` | [src/app/admin/file-types-management.tsx:65](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/admin/file-types-management.tsx#L65) | Conditional module reachability |
| 9 | `NEXT-CACHE-001` | [src/app/admin/system-settings.tsx:77](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/admin/system-settings.tsx#L77) | Conditional module reachability |
| 10 | `NEXT-CACHE-001` | [src/app/admin/users-management.tsx:65](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/admin/users-management.tsx#L65) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [src/components/layout/client-layout.tsx:20](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/components/layout/client-layout.tsx#L20) | Conditional module reachability |
| 12 | `NEXT-CACHE-001` | [src/components/ui/textarea.tsx:18](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/components/ui/textarea.tsx#L18) | Conditional module reachability |
| 13 | `NEXT-FETCH-001` | [src/app/admin/page.tsx:1](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [src/app/profile/page.tsx:1](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/profile/page.tsx#L1) | Unsupported view flow |
| 15 | `NEXT-HANDLER-001` | [src/app/api/admin/dashboard/stats/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/dashboard/stats/route.ts#L5) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [src/app/api/admin/file-types/\[id\]/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/file-types/%5Bid%5D/route.ts#L6) | Unresolved result flow for PATCH |
| 17 | `NEXT-HANDLER-001` | [src/app/api/admin/file-types/\[id\]/route.ts:58](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/file-types/%5Bid%5D/route.ts#L58) | Unresolved result flow for DELETE |
| 18 | `NEXT-HANDLER-001` | [src/app/api/admin/file-types/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/file-types/route.ts#L6) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/admin/file-types/route.ts:36](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/file-types/route.ts#L36) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/admin/settings/\[key\]/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/settings/%5Bkey%5D/route.ts#L6) | Unresolved result flow for PATCH |
| 21 | `NEXT-HANDLER-001` | [src/app/api/admin/settings/\[key\]/route.ts:49](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/settings/%5Bkey%5D/route.ts#L49) | Unresolved result flow for DELETE |
| 22 | `NEXT-HANDLER-001` | [src/app/api/admin/settings/route.ts:7](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/settings/route.ts#L7) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [src/app/api/admin/settings/route.ts:38](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/settings/route.ts#L38) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [src/app/api/admin/settings/route.ts:82](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/settings/route.ts#L82) | Unresolved result flow for PUT |
| 25 | `NEXT-HANDLER-001` | [src/app/api/admin/users/\[id\]/quota/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/%5Bid%5D/quota/route.ts#L6) | Unresolved result flow for PATCH |
| 26 | `NEXT-HANDLER-001` | [src/app/api/admin/users/\[id\]/quota/route.ts:85](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/%5Bid%5D/quota/route.ts#L85) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/admin/users/\[id\]/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/%5Bid%5D/route.ts#L6) | Unresolved result flow for PATCH |
| 28 | `NEXT-HANDLER-001` | [src/app/api/admin/users/\[id\]/status/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/%5Bid%5D/status/route.ts#L6) | Unresolved result flow for PATCH |
| 29 | `NEXT-HANDLER-001` | [src/app/api/admin/users/route.ts:7](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/route.ts#L7) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [src/app/api/admin/users/route.ts:131](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/route.ts#L131) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved result for GET |
| 32 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:10](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/%5B...nextauth%5D/route.ts#L10) | Unresolved result for POST |
| 33 | `NEXT-HANDLER-001` | [src/app/api/auth/check-2fa-requirement/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/check-2fa-requirement/route.ts#L5) | Unresolved result flow for GET |
| 34 | `NEXT-HANDLER-001` | [src/app/api/auth/check-account/route.ts:4](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/check-account/route.ts#L4) | Unresolved result flow for POST |
| 35 | `NEXT-HANDLER-001` | [src/app/api/auth/me/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/me/route.ts#L5) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [src/app/api/auth/register/route.ts:11](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/register/route.ts#L11) | Unresolved result flow for POST |
| 37 | `NEXT-HANDLER-001` | [src/app/api/auth/request-2fa/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/request-2fa/route.ts#L6) | Unresolved result flow for POST |
| 38 | `NEXT-HANDLER-001` | [src/app/api/auth/resend-verification/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/resend-verification/route.ts#L6) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [src/app/api/auth/verify-2fa/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/verify-2fa/route.ts#L6) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [src/app/api/auth/verify-credentials/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/verify-credentials/route.ts#L6) | Unresolved result flow for POST |
| 41 | `NEXT-HANDLER-001` | [src/app/api/auth/verify/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/verify/route.ts#L6) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [src/app/api/files/\[id\]/download/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/%5Bid%5D/download/route.ts#L8) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [src/app/api/files/\[id\]/favorite/route.ts:12](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/%5Bid%5D/favorite/route.ts#L12) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [src/app/api/files/\[id\]/preview/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/%5Bid%5D/preview/route.ts#L8) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [src/app/api/files/\[id\]/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/%5Bid%5D/route.ts#L5) | Unresolved result flow for DELETE |
| 46 | `NEXT-HANDLER-001` | [src/app/api/files/favorites/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/favorites/route.ts#L6) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [src/app/api/files/recent/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/recent/route.ts#L5) | Unresolved result flow for GET |
| 48 | `NEXT-HANDLER-001` | [src/app/api/files/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/route.ts#L5) | Unresolved result flow for GET |
| 49 | `NEXT-HANDLER-001` | [src/app/api/files/upload/route.ts:20](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/upload/route.ts#L20) | Unresolved result flow for POST |
| 50 | `NEXT-HANDLER-001` | [src/app/api/folders/\[id\]/favorite/route.ts:12](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/%5Bid%5D/favorite/route.ts#L12) | Unresolved result flow for POST |
| 51 | `NEXT-HANDLER-001` | [src/app/api/folders/\[id\]/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [src/app/api/folders/\[id\]/route.ts:75](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/%5Bid%5D/route.ts#L75) | Unresolved result flow for PUT |
| 53 | `NEXT-HANDLER-001` | [src/app/api/folders/\[id\]/route.ts:149](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/%5Bid%5D/route.ts#L149) | Unresolved result flow for DELETE |
| 54 | `NEXT-HANDLER-001` | [src/app/api/folders/all/route.ts:72](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/all/route.ts#L72) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [src/app/api/folders/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/route.ts#L6) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [src/app/api/folders/route.ts:70](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/route.ts#L70) | Unresolved result flow for POST |
| 57 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:4](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/health/route.ts#L4) | Unresolved result flow for GET |
| 58 | `NEXT-HANDLER-001` | [src/app/api/maintenance/check/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/maintenance/check/route.ts#L5) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [src/app/api/notifications/\[id\]/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/%5Bid%5D/route.ts#L9) | Unresolved result flow for PATCH |
| 60 | `NEXT-HANDLER-001` | [src/app/api/notifications/\[id\]/route.ts:66](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/%5Bid%5D/route.ts#L66) | Unresolved result flow for DELETE |
| 61 | `NEXT-HANDLER-001` | [src/app/api/notifications/clear-all/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/clear-all/route.ts#L9) | Unresolved result flow for DELETE |
| 62 | `NEXT-HANDLER-001` | [src/app/api/notifications/mark-all-read/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/mark-all-read/route.ts#L9) | Unresolved result flow for POST |
| 63 | `NEXT-HANDLER-001` | [src/app/api/notifications/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/route.ts#L9) | Unresolved result flow for GET |
| 64 | `NEXT-HANDLER-001` | [src/app/api/notifications/test/route.ts:18](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/test/route.ts#L18) | Unresolved result flow for POST |
| 65 | `NEXT-HANDLER-001` | [src/app/api/search/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/search/route.ts#L5) | Unresolved result flow for GET |
| 66 | `NEXT-HANDLER-001` | [src/app/api/share/\[id\]/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/%5Bid%5D/route.ts#L5) | Unresolved result flow for DELETE |
| 67 | `NEXT-HANDLER-001` | [src/app/api/share/\[id\]/route.ts:63](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/%5Bid%5D/route.ts#L63) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [src/app/api/share/download/\[token\]/route.ts:7](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/download/%5Btoken%5D/route.ts#L7) | Unresolved result flow for POST |
| 69 | `NEXT-HANDLER-001` | [src/app/api/share/public/\[token\]/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/public/%5Btoken%5D/route.ts#L5) | Unresolved result flow for POST |
| 70 | `NEXT-HANDLER-001` | [src/app/api/share/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/route.ts#L8) | Unresolved result flow for POST |
| 71 | `NEXT-HANDLER-001` | [src/app/api/share/route.ts:118](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/route.ts#L118) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [src/app/api/shared/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/shared/route.ts#L5) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [src/app/api/stats/overview/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/stats/overview/route.ts#L5) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [src/app/api/test-email/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/test-email/route.ts#L8) | Unresolved result flow for POST |
| 75 | `NEXT-HANDLER-001` | [src/app/api/trash/\[id\]/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/trash/%5Bid%5D/route.ts#L8) | Unresolved result flow for POST |
| 76 | `NEXT-HANDLER-001` | [src/app/api/trash/\[id\]/route.ts:95](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/trash/%5Bid%5D/route.ts#L95) | Unresolved result flow for DELETE |
| 77 | `NEXT-HANDLER-001` | [src/app/api/trash/empty/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/trash/empty/route.ts#L8) | Unresolved result flow for DELETE |
| 78 | `NEXT-HANDLER-001` | [src/app/api/trash/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/trash/route.ts#L6) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [src/app/api/user/change-password/route.ts:11](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/change-password/route.ts#L11) | Unresolved result flow for POST |
| 80 | `NEXT-HANDLER-001` | [src/app/api/user/login-history/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/login-history/route.ts#L6) | Unresolved result flow for GET |
| 81 | `NEXT-HANDLER-001` | [src/app/api/user/me/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/me/route.ts#L5) | Unresolved result flow for GET |
| 82 | `NEXT-HANDLER-001` | [src/app/api/user/preferences/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/preferences/route.ts#L9) | Unresolved result flow for GET |
| 83 | `NEXT-HANDLER-001` | [src/app/api/user/profile/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/profile/route.ts#L8) | Unresolved result flow for PATCH |
| 84 | `NEXT-HANDLER-001` | [src/app/api/user/settings/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/settings/route.ts#L6) | Unresolved result flow for GET |
| 85 | `NEXT-HANDLER-001` | [src/app/api/user/settings/route.ts:38](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/settings/route.ts#L38) | Unresolved result flow for PATCH |
| 86 | `NEXT-HANDLER-001` | [src/app/api/user/upload-avatar/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/upload-avatar/route.ts#L6) | Unresolved result flow for POST |
| 87 | `NEXT-ISR-001` | [src/app/api/admin/dashboard/stats/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/dashboard/stats/route.ts#L5) | Unsupported invocation path |
| 88 | `NEXT-ISR-001` | [src/app/api/admin/file-types/\[id\]/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/file-types/%5Bid%5D/route.ts#L6) | Unsupported invocation path |
| 89 | `NEXT-ISR-001` | [src/app/api/admin/file-types/\[id\]/route.ts:58](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/file-types/%5Bid%5D/route.ts#L58) | Unsupported invocation path |
| 90 | `NEXT-ISR-001` | [src/app/api/admin/file-types/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/file-types/route.ts#L6) | Unsupported invocation path |
| 91 | `NEXT-ISR-001` | [src/app/api/admin/file-types/route.ts:36](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/file-types/route.ts#L36) | Unsupported invocation path |
| 92 | `NEXT-ISR-001` | [src/app/api/admin/settings/\[key\]/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/settings/%5Bkey%5D/route.ts#L6) | Unsupported invocation path |
| 93 | `NEXT-ISR-001` | [src/app/api/admin/settings/\[key\]/route.ts:49](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/settings/%5Bkey%5D/route.ts#L49) | Unsupported invocation path |
| 94 | `NEXT-ISR-001` | [src/app/api/admin/settings/route.ts:7](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/settings/route.ts#L7) | Unsupported invocation path |
| 95 | `NEXT-ISR-001` | [src/app/api/admin/settings/route.ts:38](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/settings/route.ts#L38) | Unsupported invocation path |
| 96 | `NEXT-ISR-001` | [src/app/api/admin/settings/route.ts:82](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/settings/route.ts#L82) | Unsupported invocation path |
| 97 | `NEXT-ISR-001` | [src/app/api/admin/users/\[id\]/quota/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/%5Bid%5D/quota/route.ts#L6) | Unsupported invocation path |
| 98 | `NEXT-ISR-001` | [src/app/api/admin/users/\[id\]/quota/route.ts:85](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/%5Bid%5D/quota/route.ts#L85) | Unsupported invocation path |
| 99 | `NEXT-ISR-001` | [src/app/api/admin/users/\[id\]/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/%5Bid%5D/route.ts#L6) | Unsupported invocation path |
| 100 | `NEXT-ISR-001` | [src/app/api/admin/users/\[id\]/status/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/%5Bid%5D/status/route.ts#L6) | Unsupported invocation path |
| 101 | `NEXT-ISR-001` | [src/app/api/admin/users/route.ts:7](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/route.ts#L7) | Unsupported invocation path |
| 102 | `NEXT-ISR-001` | [src/app/api/admin/users/route.ts:131](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/admin/users/route.ts#L131) | Unsupported invocation path |
| 103 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved invocation target |
| 104 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/%5B...nextauth%5D/route.ts#L9) | Unresolved invocation target |
| 105 | `NEXT-ISR-001` | [src/app/api/auth/check-2fa-requirement/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/check-2fa-requirement/route.ts#L5) | Unsupported invocation path |
| 106 | `NEXT-ISR-001` | [src/app/api/auth/check-account/route.ts:4](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/check-account/route.ts#L4) | Unsupported invocation path |
| 107 | `NEXT-ISR-001` | [src/app/api/auth/me/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/me/route.ts#L5) | Unsupported invocation path |
| 108 | `NEXT-ISR-001` | [src/app/api/auth/register/route.ts:11](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/register/route.ts#L11) | Unsupported invocation path |
| 109 | `NEXT-ISR-001` | [src/app/api/auth/request-2fa/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/request-2fa/route.ts#L6) | Unsupported invocation path |
| 110 | `NEXT-ISR-001` | [src/app/api/auth/resend-verification/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/resend-verification/route.ts#L6) | Unsupported invocation path |
| 111 | `NEXT-ISR-001` | [src/app/api/auth/verify-2fa/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/verify-2fa/route.ts#L6) | Unsupported invocation path |
| 112 | `NEXT-ISR-001` | [src/app/api/auth/verify-credentials/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/verify-credentials/route.ts#L6) | Unsupported invocation path |
| 113 | `NEXT-ISR-001` | [src/app/api/auth/verify/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/auth/verify/route.ts#L6) | Unsupported invocation path |
| 114 | `NEXT-ISR-001` | [src/app/api/files/\[id\]/download/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/%5Bid%5D/download/route.ts#L8) | Unsupported invocation path |
| 115 | `NEXT-ISR-001` | [src/app/api/files/\[id\]/favorite/route.ts:12](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/%5Bid%5D/favorite/route.ts#L12) | Unsupported invocation path |
| 116 | `NEXT-ISR-001` | [src/app/api/files/\[id\]/preview/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/%5Bid%5D/preview/route.ts#L8) | Unsupported invocation path |
| 117 | `NEXT-ISR-001` | [src/app/api/files/\[id\]/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 118 | `NEXT-ISR-001` | [src/app/api/files/favorites/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/favorites/route.ts#L6) | Unsupported invocation path |
| 119 | `NEXT-ISR-001` | [src/app/api/files/recent/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/recent/route.ts#L5) | Unsupported invocation path |
| 120 | `NEXT-ISR-001` | [src/app/api/files/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/route.ts#L5) | Unsupported invocation path |
| 121 | `NEXT-ISR-001` | [src/app/api/files/upload/route.ts:20](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/files/upload/route.ts#L20) | Unsupported invocation path |
| 122 | `NEXT-ISR-001` | [src/app/api/folders/\[id\]/favorite/route.ts:12](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/%5Bid%5D/favorite/route.ts#L12) | Unsupported invocation path |
| 123 | `NEXT-ISR-001` | [src/app/api/folders/\[id\]/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/%5Bid%5D/route.ts#L6) | Unsupported invocation path |
| 124 | `NEXT-ISR-001` | [src/app/api/folders/\[id\]/route.ts:75](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/%5Bid%5D/route.ts#L75) | Unsupported invocation path |
| 125 | `NEXT-ISR-001` | [src/app/api/folders/\[id\]/route.ts:149](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/%5Bid%5D/route.ts#L149) | Unsupported invocation path |
| 126 | `NEXT-ISR-001` | [src/app/api/folders/all/route.ts:72](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/all/route.ts#L72) | Unsupported invocation path |
| 127 | `NEXT-ISR-001` | [src/app/api/folders/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/route.ts#L6) | Unsupported invocation path |
| 128 | `NEXT-ISR-001` | [src/app/api/folders/route.ts:70](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/folders/route.ts#L70) | Unsupported invocation path |
| 129 | `NEXT-ISR-001` | [src/app/api/health/route.ts:4](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/health/route.ts#L4) | Unsupported invocation path |
| 130 | `NEXT-ISR-001` | [src/app/api/maintenance/check/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/maintenance/check/route.ts#L5) | Unsupported invocation path |
| 131 | `NEXT-ISR-001` | [src/app/api/notifications/\[id\]/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/%5Bid%5D/route.ts#L9) | Unsupported invocation path |
| 132 | `NEXT-ISR-001` | [src/app/api/notifications/\[id\]/route.ts:66](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/%5Bid%5D/route.ts#L66) | Unsupported invocation path |
| 133 | `NEXT-ISR-001` | [src/app/api/notifications/clear-all/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/clear-all/route.ts#L9) | Unsupported invocation path |
| 134 | `NEXT-ISR-001` | [src/app/api/notifications/mark-all-read/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/mark-all-read/route.ts#L9) | Unsupported invocation path |
| 135 | `NEXT-ISR-001` | [src/app/api/notifications/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/route.ts#L9) | Unsupported invocation path |
| 136 | `NEXT-ISR-001` | [src/app/api/notifications/test/route.ts:18](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/notifications/test/route.ts#L18) | Unsupported invocation path |
| 137 | `NEXT-ISR-001` | [src/app/api/search/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/search/route.ts#L5) | Unsupported invocation path |
| 138 | `NEXT-ISR-001` | [src/app/api/share/\[id\]/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 139 | `NEXT-ISR-001` | [src/app/api/share/\[id\]/route.ts:63](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/%5Bid%5D/route.ts#L63) | Unsupported invocation path |
| 140 | `NEXT-ISR-001` | [src/app/api/share/download/\[token\]/route.ts:7](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/download/%5Btoken%5D/route.ts#L7) | Unsupported invocation path |
| 141 | `NEXT-ISR-001` | [src/app/api/share/public/\[token\]/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/public/%5Btoken%5D/route.ts#L5) | Unsupported invocation path |
| 142 | `NEXT-ISR-001` | [src/app/api/share/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/route.ts#L8) | Unsupported invocation path |
| 143 | `NEXT-ISR-001` | [src/app/api/share/route.ts:118](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/share/route.ts#L118) | Unsupported invocation path |
| 144 | `NEXT-ISR-001` | [src/app/api/shared/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/shared/route.ts#L5) | Unsupported invocation path |
| 145 | `NEXT-ISR-001` | [src/app/api/stats/overview/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/stats/overview/route.ts#L5) | Unsupported invocation path |
| 146 | `NEXT-ISR-001` | [src/app/api/test-email/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/test-email/route.ts#L8) | Unsupported invocation path |
| 147 | `NEXT-ISR-001` | [src/app/api/trash/\[id\]/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/trash/%5Bid%5D/route.ts#L8) | Unsupported invocation path |
| 148 | `NEXT-ISR-001` | [src/app/api/trash/\[id\]/route.ts:95](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/trash/%5Bid%5D/route.ts#L95) | Unsupported invocation path |
| 149 | `NEXT-ISR-001` | [src/app/api/trash/empty/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/trash/empty/route.ts#L8) | Unsupported invocation path |
| 150 | `NEXT-ISR-001` | [src/app/api/trash/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/trash/route.ts#L6) | Unsupported invocation path |
| 151 | `NEXT-ISR-001` | [src/app/api/user/change-password/route.ts:11](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/change-password/route.ts#L11) | Unsupported invocation path |
| 152 | `NEXT-ISR-001` | [src/app/api/user/login-history/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/login-history/route.ts#L6) | Unsupported invocation path |
| 153 | `NEXT-ISR-001` | [src/app/api/user/me/route.ts:5](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/me/route.ts#L5) | Unsupported invocation path |
| 154 | `NEXT-ISR-001` | [src/app/api/user/preferences/route.ts:9](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/preferences/route.ts#L9) | Unsupported invocation path |
| 155 | `NEXT-ISR-001` | [src/app/api/user/profile/route.ts:8](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/profile/route.ts#L8) | Unsupported invocation path |
| 156 | `NEXT-ISR-001` | [src/app/api/user/settings/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/settings/route.ts#L6) | Unsupported invocation path |
| 157 | `NEXT-ISR-001` | [src/app/api/user/settings/route.ts:38](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/settings/route.ts#L38) | Unsupported invocation path |
| 158 | `NEXT-ISR-001` | [src/app/api/user/upload-avatar/route.ts:6](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/api/user/upload-avatar/route.ts#L6) | Unsupported invocation path |
| 159 | `NEXT-LINK-001` | [src/components/layout/app-sidebar.tsx:197](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/components/layout/app-sidebar.tsx#L197) | Cannot verify next/link#default href, as |
| 160 | `NEXT-LINK-001` | [src/components/layout/app-sidebar.tsx:245](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/components/layout/app-sidebar.tsx#L245) | Cannot verify next/link#default href, as |
| 161 | `NEXT-LINK-001` | [src/components/layout/app-sidebar.tsx:292](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/components/layout/app-sidebar.tsx#L292) | Cannot verify next/link#default href, as |
| 162 | `NEXT-RSC-001` | [src/app/admin/page.tsx:1](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/admin/page.tsx#L1) | Unresolved nested view calls |
| 163 | `NEXT-RSC-001` | [src/app/profile/page.tsx:1](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/profile/page.tsx#L1) | Unsupported view flow |
| 164 | `NEXT-SCRIPT-001` | [src/app/profile/page.tsx:1](https://github.com/youssef509/Platinum-Drive/blob/c2b56bc3e6dccb343b3d67de7922362bceb3c5a2/src/app/profile/page.tsx#L1) | Unsupported view flow |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.1 | 0 | 246 | 164 | 1,024 |
| `react` | 19.1.4 | 0 | 108 | 0 | 0 |
| `@clerk/nextjs` | 7.0.7 | 1 | 44 | 0 | 0 |
| `zod` | 4.1.12 | 0 | 34 | 0 | 0 |
| `nodemailer` | 8.0.4 | 0 | 0 | 0 | 9 |
| `@prisma/client` | 6.17.1 | 0 | 0 | 0 | 7 |
| `react-dom` | 19.1.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.14 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **432** | **164** | **1,040** |

<details>
<summary>Results by rule (52 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-005`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) | 1 | 0 | 0 | 0 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 43 | 0 | 0 |
| [`CLERK-NEXT-009`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/currentUser.ts#L33-L46) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 6 | 402 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 74 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 6 | 402 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 40 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 18 | 2 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 17 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 72 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 72 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 18 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 21 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 94 | 2 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 72 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 77 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 19 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-005`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mailer/index.ts#L394-L402) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-011`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/mail-composer/index.ts#L887-L923) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 17 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 40 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 47 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 25 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.17.1 (rules cover 7.x), `nodemailer` 8.0.4 (rules cover 10.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 39 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@types/bcryptjs`, `@types/mime-types`, `@types/node`, `@types/nodemailer`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@vercel/blob`, `bcryptjs`, `class-variance-authority`, `clsx`, `input-otp`, `lucide-react`, `mime-types`, `next-themes`, `prisma`, `react-dropzone`, `react-syntax-highlighter`, `sharp`, `sonner`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/youssef509/Platinum-Drive.git
cd Platinum-Drive
git checkout c2b56bc3e6dccb343b3d67de7922362bceb3c5a2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
