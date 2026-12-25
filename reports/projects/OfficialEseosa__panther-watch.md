# OfficialEseosa/panther-watch

The scan reported no problems. 176 of the 4,632 checks stayed open.

| | |
|---|---|
| Project | [OfficialEseosa/panther-watch](https://github.com/OfficialEseosa/panther-watch) |
| Commit | [`29cadf3`](https://github.com/OfficialEseosa/panther-watch/tree/29cadf39e547f4da2ae86bcd017a586b88e661d5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 439 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,632 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,276 | The code follows the rule |
| Open | 176 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,180 | The rule does not concern this place or the installed version |
| **Total** | **4,632** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [OfficialEseosa__panther-watch.csv.gz](OfficialEseosa__panther-watch.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 107 | Another function builds it. |
| The call cannot be followed | 27 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 8 | It depends on a condition that the source does not settle. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **176** | |

<details>
<summary>All 176 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-008` | [web/src/app/api/test/reset/route.ts:17](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/reset/route.ts#L17) | A condition decides whether drizzle-orm#sql.raw runs |
| 2 | `DRIZZLE-008` | [web/src/lib/course-meta/catalog.ts:235](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/lib/course-meta/catalog.ts#L235) | Unresolved argument of drizzle-orm#sql.raw |
| 3 | `JOSE-005` | [web/src/lib/oauth/client-assertion.ts:48](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/lib/oauth/client-assertion.ts#L48) | Unresolved argument of jose#decodeJwt |
| 4 | `JOSE-006` | [web/src/lib/oauth/client-assertion.ts:84](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/lib/oauth/client-assertion.ts#L84) | Cannot verify jose#createLocalJWKSet keys |
| 5 | `JOSE-011` | [web/tests/mcp/oauth-private-key-jwt.test.ts:106](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/tests/mcp/oauth-private-key-jwt.test.ts#L106) | Unresolved argument of jose#SignJWT |
| 6 | `NEXT-ACTION-001` | [web/src/components/dashboard/WhatsNewFinale.tsx:25](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/dashboard/WhatsNewFinale.tsx#L25) | Conditional module reachability |
| 7 | `NEXT-ACTION-001` | [web/src/components/dashboard/WhatsNewFinale.tsx:242](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/dashboard/WhatsNewFinale.tsx#L242) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [web/src/components/dashboard/WhatsNewShowcase.tsx:203](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/dashboard/WhatsNewShowcase.tsx#L203) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [web/src/components/dashboard/WhatsNewShowcase.tsx:332](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/dashboard/WhatsNewShowcase.tsx#L332) | Conditional module reachability |
| 10 | `NEXT-CACHE-001` | [web/src/components/dashboard/WhatsNewFinale.tsx:25](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/dashboard/WhatsNewFinale.tsx#L25) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [web/src/components/dashboard/WhatsNewFinale.tsx:242](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/dashboard/WhatsNewFinale.tsx#L242) | Conditional module reachability |
| 12 | `NEXT-CACHE-001` | [web/src/components/dashboard/WhatsNewShowcase.tsx:203](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/dashboard/WhatsNewShowcase.tsx#L203) | Conditional module reachability |
| 13 | `NEXT-CACHE-001` | [web/src/components/dashboard/WhatsNewShowcase.tsx:332](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/dashboard/WhatsNewShowcase.tsx#L332) | Conditional module reachability |
| 14 | `NEXT-FETCH-001` | [web/src/app/developers/page.tsx:1](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/developers/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [web/src/app/page.tsx:1](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-HANDLER-001` | [web/src/app/.well-known/oauth-authorization-server/route.ts:5](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/.well-known/oauth-authorization-server/route.ts#L5) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [web/src/app/.well-known/oauth-authorization-server/route.ts:14](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/.well-known/oauth-authorization-server/route.ts#L14) | Unresolved result for OPTIONS |
| 18 | `NEXT-HANDLER-001` | [web/src/app/.well-known/oauth-protected-resource/api/mcp/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/.well-known/oauth-protected-resource/api/mcp/route.ts#L9) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [web/src/app/.well-known/oauth-protected-resource/api/mcp/route.ts:17](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/.well-known/oauth-protected-resource/api/mcp/route.ts#L17) | Unresolved result for OPTIONS |
| 20 | `NEXT-HANDLER-001` | [web/src/app/.well-known/oauth-protected-resource/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/.well-known/oauth-protected-resource/route.ts#L9) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [web/src/app/.well-known/oauth-protected-resource/route.ts:17](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/.well-known/oauth-protected-resource/route.ts#L17) | Unresolved result for OPTIONS |
| 22 | `NEXT-HANDLER-001` | [web/src/app/api/account/connected-apps/route.ts:7](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/account/connected-apps/route.ts#L7) | Unresolved entry GET |
| 23 | `NEXT-HANDLER-001` | [web/src/app/api/account/connected-apps/route.ts:21](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/account/connected-apps/route.ts#L21) | Unresolved entry DELETE |
| 24 | `NEXT-HANDLER-001` | [web/src/app/api/account/route.ts:12](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/account/route.ts#L12) | Unresolved entry GET |
| 25 | `NEXT-HANDLER-001` | [web/src/app/api/account/route.ts:26](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/account/route.ts#L26) | Unresolved entry PATCH |
| 26 | `NEXT-HANDLER-001` | [web/src/app/api/account/route.ts:43](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/account/route.ts#L43) | Unresolved entry DELETE |
| 27 | `NEXT-HANDLER-001` | [web/src/app/api/admin/announcements/\[id\]/route.ts:14](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/announcements/%5Bid%5D/route.ts#L14) | Unresolved entry PATCH |
| 28 | `NEXT-HANDLER-001` | [web/src/app/api/admin/announcements/\[id\]/route.ts:26](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/announcements/%5Bid%5D/route.ts#L26) | Unresolved entry DELETE |
| 29 | `NEXT-HANDLER-001` | [web/src/app/api/admin/announcements/route.ts:6](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/announcements/route.ts#L6) | Unresolved entry GET |
| 30 | `NEXT-HANDLER-001` | [web/src/app/api/admin/announcements/route.ts:19](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/announcements/route.ts#L19) | Unresolved entry POST |
| 31 | `NEXT-HANDLER-001` | [web/src/app/api/admin/email/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/email/route.ts#L10) | Unresolved entry POST |
| 32 | `NEXT-HANDLER-001` | [web/src/app/api/admin/email/test-alert/route.ts:15](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/email/test-alert/route.ts#L15) | Unresolved entry POST |
| 33 | `NEXT-HANDLER-001` | [web/src/app/api/admin/grades/\[term\]/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/grades/%5Bterm%5D/route.ts#L10) | Unresolved entry DELETE |
| 34 | `NEXT-HANDLER-001` | [web/src/app/api/admin/grades/refresh/route.ts:14](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/grades/refresh/route.ts#L14) | Unresolved entry POST |
| 35 | `NEXT-HANDLER-001` | [web/src/app/api/admin/grades/status/route.ts:6](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/grades/status/route.ts#L6) | Unresolved entry GET |
| 36 | `NEXT-HANDLER-001` | [web/src/app/api/admin/grades/upload/route.ts:21](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/grades/upload/route.ts#L21) | Unresolved entry POST |
| 37 | `NEXT-HANDLER-001` | [web/src/app/api/admin/jobs/route.ts:16](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/jobs/route.ts#L16) | Unresolved entry GET |
| 38 | `NEXT-HANDLER-001` | [web/src/app/api/admin/me/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/me/route.ts#L9) | Unresolved entry GET |
| 39 | `NEXT-HANDLER-001` | [web/src/app/api/admin/stats/route.ts:6](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/stats/route.ts#L6) | Unresolved entry GET |
| 40 | `NEXT-HANDLER-001` | [web/src/app/api/admin/users/route.ts:11](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/users/route.ts#L11) | Unresolved entry GET |
| 41 | `NEXT-HANDLER-001` | [web/src/app/api/announcements/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/announcements/route.ts#L10) | Unresolved entry GET |
| 42 | `NEXT-HANDLER-001` | [web/src/app/api/assistant/chat/route.ts:76](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/assistant/chat/route.ts#L76) | Unresolved entry POST |
| 43 | `NEXT-HANDLER-001` | [web/src/app/api/auth/google/callback/route.ts:42](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/auth/google/callback/route.ts#L42) | Unresolved result flow for GET |
| 44 | `NEXT-HANDLER-001` | [web/src/app/api/auth/google/login/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/auth/google/login/route.ts#L10) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [web/src/app/api/auth/logout/route.ts:6](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/auth/logout/route.ts#L6) | Unresolved result flow for POST |
| 46 | `NEXT-HANDLER-001` | [web/src/app/api/courses/catalog/route.ts:47](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/catalog/route.ts#L47) | Unresolved result for GET |
| 47 | `NEXT-HANDLER-001` | [web/src/app/api/courses/meta/batch/route.ts:11](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/meta/batch/route.ts#L11) | Unresolved entry POST |
| 48 | `NEXT-HANDLER-001` | [web/src/app/api/courses/meta/route.ts:31](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/meta/route.ts#L31) | Unresolved entry GET |
| 49 | `NEXT-HANDLER-001` | [web/src/app/api/courses/requirements/route.ts:32](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/requirements/route.ts#L32) | Unresolved entry GET |
| 50 | `NEXT-HANDLER-001` | [web/src/app/api/courses/search/route.ts:32](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/search/route.ts#L32) | Unresolved entry GET |
| 51 | `NEXT-HANDLER-001` | [web/src/app/api/courses/subjects/route.ts:30](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/subjects/route.ts#L30) | Unresolved entry GET |
| 52 | `NEXT-HANDLER-001` | [web/src/app/api/courses/terms/route.ts:32](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/terms/route.ts#L32) | Unresolved entry GET |
| 53 | `NEXT-HANDLER-001` | [web/src/app/api/cron/catalog/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/catalog/route.ts#L9) | Unresolved result for POST |
| 54 | `NEXT-HANDLER-001` | [web/src/app/api/cron/cleanup/route.ts:15](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/cleanup/route.ts#L15) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [web/src/app/api/cron/cleanup/route.ts:15](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/cleanup/route.ts#L15) | Unresolved result flow for POST |
| 56 | `NEXT-HANDLER-001` | [web/src/app/api/cron/grades/route.ts:8](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/grades/route.ts#L8) | Unresolved result for POST |
| 57 | `NEXT-HANDLER-001` | [web/src/app/api/cron/syllabi/route.ts:8](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/syllabi/route.ts#L8) | Unresolved result for POST |
| 58 | `NEXT-HANDLER-001` | [web/src/app/api/cron/watch/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/watch/route.ts#L10) | Unresolved result for POST |
| 59 | `NEXT-HANDLER-001` | [web/src/app/api/mcp/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/mcp/route.ts#L10) | Unresolved result flow for DELETE |
| 60 | `NEXT-HANDLER-001` | [web/src/app/api/mcp/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/mcp/route.ts#L10) | Unresolved result flow for GET |
| 61 | `NEXT-HANDLER-001` | [web/src/app/api/mcp/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/mcp/route.ts#L10) | Unresolved result flow for POST |
| 62 | `NEXT-HANDLER-001` | [web/src/app/api/oauth/authorize/decision/route.ts:20](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/authorize/decision/route.ts#L20) | Unresolved entry POST |
| 63 | `NEXT-HANDLER-001` | [web/src/app/api/oauth/authorize/route.ts:16](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/authorize/route.ts#L16) | Unresolved entry GET |
| 64 | `NEXT-HANDLER-001` | [web/src/app/api/oauth/register/route.ts:15](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/register/route.ts#L15) | Unresolved result for POST |
| 65 | `NEXT-HANDLER-001` | [web/src/app/api/oauth/register/route.ts:28](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/register/route.ts#L28) | Unresolved result for OPTIONS |
| 66 | `NEXT-HANDLER-001` | [web/src/app/api/oauth/revoke/route.ts:11](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/revoke/route.ts#L11) | Unresolved result for POST |
| 67 | `NEXT-HANDLER-001` | [web/src/app/api/oauth/revoke/route.ts:22](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/revoke/route.ts#L22) | Unresolved result for OPTIONS |
| 68 | `NEXT-HANDLER-001` | [web/src/app/api/oauth/token/route.ts:23](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/token/route.ts#L23) | Unresolved result for POST |
| 69 | `NEXT-HANDLER-001` | [web/src/app/api/oauth/token/route.ts:54](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/token/route.ts#L54) | Unresolved result for OPTIONS |
| 70 | `NEXT-HANDLER-001` | [web/src/app/api/schedule/color/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/schedule/color/route.ts#L9) | Unresolved entry PATCH |
| 71 | `NEXT-HANDLER-001` | [web/src/app/api/schedule/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/schedule/route.ts#L9) | Unresolved entry GET |
| 72 | `NEXT-HANDLER-001` | [web/src/app/api/schedule/route.ts:22](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/schedule/route.ts#L22) | Unresolved entry POST |
| 73 | `NEXT-HANDLER-001` | [web/src/app/api/schedule/route.ts:33](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/schedule/route.ts#L33) | Unresolved entry DELETE |
| 74 | `NEXT-HANDLER-001` | [web/src/app/api/test/email-log/route.ts:8](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/email-log/route.ts#L8) | Unresolved result flow for GET |
| 75 | `NEXT-HANDLER-001` | [web/src/app/api/test/health/route.ts:5](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/health/route.ts#L5) | Unresolved result flow for GET |
| 76 | `NEXT-HANDLER-001` | [web/src/app/api/test/job-runs/route.ts:8](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/job-runs/route.ts#L8) | Unresolved result flow for GET |
| 77 | `NEXT-HANDLER-001` | [web/src/app/api/test/login/route.ts:26](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/login/route.ts#L26) | Unresolved result flow for POST |
| 78 | `NEXT-HANDLER-001` | [web/src/app/api/test/login/route.ts:78](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/login/route.ts#L78) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [web/src/app/api/test/reset/route.ts:11](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/reset/route.ts#L11) | Unresolved result for POST |
| 80 | `NEXT-HANDLER-001` | [web/src/app/api/test/watches/route.ts:12](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/watches/route.ts#L12) | Unresolved result flow for GET |
| 81 | `NEXT-HANDLER-001` | [web/src/app/api/test/watches/route.ts:34](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/watches/route.ts#L34) | Unresolved result for PATCH |
| 82 | `NEXT-HANDLER-001` | [web/src/app/api/watches/details/route.ts:14](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/watches/details/route.ts#L14) | Unresolved entry GET |
| 83 | `NEXT-HANDLER-001` | [web/src/app/api/watches/route.ts:6](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/watches/route.ts#L6) | Unresolved entry GET |
| 84 | `NEXT-HANDLER-001` | [web/src/app/api/watches/route.ts:22](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/watches/route.ts#L22) | Unresolved entry POST |
| 85 | `NEXT-HANDLER-001` | [web/src/app/api/watches/route.ts:33](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/watches/route.ts#L33) | Unresolved entry DELETE |
| 86 | `NEXT-ISR-001` | [web/src/app/.well-known/oauth-authorization-server/route.ts:5](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/.well-known/oauth-authorization-server/route.ts#L5) | Unresolved invocation target |
| 87 | `NEXT-ISR-001` | [web/src/app/.well-known/oauth-protected-resource/api/mcp/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/.well-known/oauth-protected-resource/api/mcp/route.ts#L9) | Unresolved invocation target |
| 88 | `NEXT-ISR-001` | [web/src/app/.well-known/oauth-protected-resource/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/.well-known/oauth-protected-resource/route.ts#L9) | Unresolved invocation target |
| 89 | `NEXT-ISR-001` | [web/src/app/api/account/connected-apps/route.ts:7](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/account/connected-apps/route.ts#L7) | Unresolved entry GET |
| 90 | `NEXT-ISR-001` | [web/src/app/api/account/connected-apps/route.ts:21](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/account/connected-apps/route.ts#L21) | Unresolved entry DELETE |
| 91 | `NEXT-ISR-001` | [web/src/app/api/account/route.ts:12](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/account/route.ts#L12) | Unresolved entry GET |
| 92 | `NEXT-ISR-001` | [web/src/app/api/account/route.ts:26](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/account/route.ts#L26) | Unresolved entry PATCH |
| 93 | `NEXT-ISR-001` | [web/src/app/api/account/route.ts:43](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/account/route.ts#L43) | Unresolved entry DELETE |
| 94 | `NEXT-ISR-001` | [web/src/app/api/admin/announcements/\[id\]/route.ts:14](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/announcements/%5Bid%5D/route.ts#L14) | Unresolved entry PATCH |
| 95 | `NEXT-ISR-001` | [web/src/app/api/admin/announcements/\[id\]/route.ts:26](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/announcements/%5Bid%5D/route.ts#L26) | Unresolved entry DELETE |
| 96 | `NEXT-ISR-001` | [web/src/app/api/admin/announcements/route.ts:6](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/announcements/route.ts#L6) | Unresolved entry GET |
| 97 | `NEXT-ISR-001` | [web/src/app/api/admin/announcements/route.ts:19](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/announcements/route.ts#L19) | Unresolved entry POST |
| 98 | `NEXT-ISR-001` | [web/src/app/api/admin/email/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/email/route.ts#L10) | Unresolved entry POST |
| 99 | `NEXT-ISR-001` | [web/src/app/api/admin/email/test-alert/route.ts:15](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/email/test-alert/route.ts#L15) | Unresolved entry POST |
| 100 | `NEXT-ISR-001` | [web/src/app/api/admin/grades/\[term\]/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/grades/%5Bterm%5D/route.ts#L10) | Unresolved entry DELETE |
| 101 | `NEXT-ISR-001` | [web/src/app/api/admin/grades/refresh/route.ts:14](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/grades/refresh/route.ts#L14) | Unresolved entry POST |
| 102 | `NEXT-ISR-001` | [web/src/app/api/admin/grades/status/route.ts:6](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/grades/status/route.ts#L6) | Unresolved entry GET |
| 103 | `NEXT-ISR-001` | [web/src/app/api/admin/grades/upload/route.ts:21](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/grades/upload/route.ts#L21) | Unresolved entry POST |
| 104 | `NEXT-ISR-001` | [web/src/app/api/admin/jobs/route.ts:16](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/jobs/route.ts#L16) | Unresolved entry GET |
| 105 | `NEXT-ISR-001` | [web/src/app/api/admin/me/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/me/route.ts#L9) | Unresolved entry GET |
| 106 | `NEXT-ISR-001` | [web/src/app/api/admin/stats/route.ts:6](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/stats/route.ts#L6) | Unresolved entry GET |
| 107 | `NEXT-ISR-001` | [web/src/app/api/admin/users/route.ts:11](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/admin/users/route.ts#L11) | Unresolved entry GET |
| 108 | `NEXT-ISR-001` | [web/src/app/api/announcements/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/announcements/route.ts#L10) | Unresolved entry GET |
| 109 | `NEXT-ISR-001` | [web/src/app/api/assistant/chat/route.ts:76](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/assistant/chat/route.ts#L76) | Unresolved entry POST |
| 110 | `NEXT-ISR-001` | [web/src/app/api/auth/google/callback/route.ts:42](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/auth/google/callback/route.ts#L42) | Unresolved invocation target |
| 111 | `NEXT-ISR-001` | [web/src/app/api/auth/google/login/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/auth/google/login/route.ts#L10) | Unresolved invocation target |
| 112 | `NEXT-ISR-001` | [web/src/app/api/auth/logout/route.ts:6](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/auth/logout/route.ts#L6) | Unresolved invocation target |
| 113 | `NEXT-ISR-001` | [web/src/app/api/courses/catalog/route.ts:46](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/catalog/route.ts#L46) | Unsupported invocation path |
| 114 | `NEXT-ISR-001` | [web/src/app/api/courses/meta/batch/route.ts:11](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/meta/batch/route.ts#L11) | Unresolved entry POST |
| 115 | `NEXT-ISR-001` | [web/src/app/api/courses/meta/route.ts:31](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/meta/route.ts#L31) | Unresolved entry GET |
| 116 | `NEXT-ISR-001` | [web/src/app/api/courses/requirements/route.ts:32](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/requirements/route.ts#L32) | Unresolved entry GET |
| 117 | `NEXT-ISR-001` | [web/src/app/api/courses/search/route.ts:32](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/search/route.ts#L32) | Unresolved entry GET |
| 118 | `NEXT-ISR-001` | [web/src/app/api/courses/subjects/route.ts:30](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/subjects/route.ts#L30) | Unresolved entry GET |
| 119 | `NEXT-ISR-001` | [web/src/app/api/courses/terms/route.ts:32](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/courses/terms/route.ts#L32) | Unresolved entry GET |
| 120 | `NEXT-ISR-001` | [web/src/app/api/cron/catalog/route.ts:8](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/catalog/route.ts#L8) | Unresolved invocation target |
| 121 | `NEXT-ISR-001` | [web/src/app/api/cron/cleanup/route.ts:26](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/cleanup/route.ts#L26) | Unsupported invocation path |
| 122 | `NEXT-ISR-001` | [web/src/app/api/cron/cleanup/route.ts:26](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/cleanup/route.ts#L26) | Unsupported invocation path |
| 123 | `NEXT-ISR-001` | [web/src/app/api/cron/grades/route.ts:7](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/grades/route.ts#L7) | Unresolved invocation target |
| 124 | `NEXT-ISR-001` | [web/src/app/api/cron/syllabi/route.ts:7](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/syllabi/route.ts#L7) | Unresolved invocation target |
| 125 | `NEXT-ISR-001` | [web/src/app/api/cron/watch/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/cron/watch/route.ts#L9) | Unresolved invocation target |
| 126 | `NEXT-ISR-001` | [web/src/app/api/mcp/route.ts:15](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/mcp/route.ts#L15) | Unresolved invocation target |
| 127 | `NEXT-ISR-001` | [web/src/app/api/mcp/route.ts:15](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/mcp/route.ts#L15) | Unresolved invocation target |
| 128 | `NEXT-ISR-001` | [web/src/app/api/mcp/route.ts:15](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/mcp/route.ts#L15) | Unresolved invocation target |
| 129 | `NEXT-ISR-001` | [web/src/app/api/oauth/authorize/decision/route.ts:20](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/authorize/decision/route.ts#L20) | Unresolved entry POST |
| 130 | `NEXT-ISR-001` | [web/src/app/api/oauth/authorize/route.ts:16](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/authorize/route.ts#L16) | Unresolved entry GET |
| 131 | `NEXT-ISR-001` | [web/src/app/api/oauth/register/route.ts:14](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/register/route.ts#L14) | Unsupported invocation path |
| 132 | `NEXT-ISR-001` | [web/src/app/api/oauth/revoke/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/revoke/route.ts#L10) | Unsupported invocation path |
| 133 | `NEXT-ISR-001` | [web/src/app/api/oauth/token/route.ts:22](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/oauth/token/route.ts#L22) | Unsupported invocation path |
| 134 | `NEXT-ISR-001` | [web/src/app/api/schedule/color/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/schedule/color/route.ts#L9) | Unresolved entry PATCH |
| 135 | `NEXT-ISR-001` | [web/src/app/api/schedule/route.ts:9](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/schedule/route.ts#L9) | Unresolved entry GET |
| 136 | `NEXT-ISR-001` | [web/src/app/api/schedule/route.ts:22](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/schedule/route.ts#L22) | Unresolved entry POST |
| 137 | `NEXT-ISR-001` | [web/src/app/api/schedule/route.ts:33](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/schedule/route.ts#L33) | Unresolved entry DELETE |
| 138 | `NEXT-ISR-001` | [web/src/app/api/test/email-log/route.ts:8](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/email-log/route.ts#L8) | Unresolved invocation target |
| 139 | `NEXT-ISR-001` | [web/src/app/api/test/health/route.ts:5](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/health/route.ts#L5) | Unresolved invocation target |
| 140 | `NEXT-ISR-001` | [web/src/app/api/test/job-runs/route.ts:8](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/job-runs/route.ts#L8) | Unresolved invocation target |
| 141 | `NEXT-ISR-001` | [web/src/app/api/test/login/route.ts:26](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/login/route.ts#L26) | Unresolved invocation target |
| 142 | `NEXT-ISR-001` | [web/src/app/api/test/login/route.ts:78](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/login/route.ts#L78) | Unresolved invocation target |
| 143 | `NEXT-ISR-001` | [web/src/app/api/test/reset/route.ts:10](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/reset/route.ts#L10) | Unresolved invocation target |
| 144 | `NEXT-ISR-001` | [web/src/app/api/test/watches/route.ts:12](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/watches/route.ts#L12) | Unresolved invocation target |
| 145 | `NEXT-ISR-001` | [web/src/app/api/test/watches/route.ts:33](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/test/watches/route.ts#L33) | Unresolved invocation target |
| 146 | `NEXT-ISR-001` | [web/src/app/api/watches/details/route.ts:14](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/watches/details/route.ts#L14) | Unresolved entry GET |
| 147 | `NEXT-ISR-001` | [web/src/app/api/watches/route.ts:6](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/watches/route.ts#L6) | Unresolved entry GET |
| 148 | `NEXT-ISR-001` | [web/src/app/api/watches/route.ts:22](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/watches/route.ts#L22) | Unresolved entry POST |
| 149 | `NEXT-ISR-001` | [web/src/app/api/watches/route.ts:33](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/api/watches/route.ts#L33) | Unresolved entry DELETE |
| 150 | `NEXT-LINK-001` | [web/src/components/admin/AdminTabs.tsx:39](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/admin/AdminTabs.tsx#L39) | Cannot verify next/link#default href, as |
| 151 | `NEXT-LINK-001` | [web/src/components/assistant/RichText.tsx:59](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/assistant/RichText.tsx#L59) | Cannot verify next/link#default href, as |
| 152 | `NEXT-LINK-001` | [web/src/components/courses/ResultsToolbar.tsx:14](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/courses/ResultsToolbar.tsx#L14) | Cannot verify next/link#default href, as |
| 153 | `NEXT-LINK-001` | [web/src/components/shell/Brand.tsx:32](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/shell/Brand.tsx#L32) | Cannot verify next/link#default href, as |
| 154 | `NEXT-LINK-001` | [web/src/components/shell/MobileNav.tsx:38](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/shell/MobileNav.tsx#L38) | Cannot verify next/link#default href, as |
| 155 | `NEXT-LINK-001` | [web/src/components/shell/MobileNav.tsx:93](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/shell/MobileNav.tsx#L93) | Cannot verify next/link#default href, as |
| 156 | `NEXT-LINK-001` | [web/src/components/shell/Sidebar.tsx:57](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/shell/Sidebar.tsx#L57) | Cannot verify next/link#default href, as |
| 157 | `NEXT-LINK-001` | [web/src/components/ui/Button.tsx:79](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/ui/Button.tsx#L79) | Cannot verify next/link#default href, as |
| 158 | `NEXT-LINK-001` | [web/src/components/ui/Card.tsx:66](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/ui/Card.tsx#L66) | Cannot verify next/link#default href, as |
| 159 | `NEXT-LINK-001` | [web/src/components/ui/Chip.tsx:33](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/ui/Chip.tsx#L33) | Cannot verify next/link#default href, as |
| 160 | `NEXT-LINK-001` | [web/src/components/ui/Menu.tsx:202](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/ui/Menu.tsx#L202) | Cannot verify next/link#default href, as |
| 161 | `NEXT-LINK-001` | [web/src/components/ui/TabNav.tsx:50](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/ui/TabNav.tsx#L50) | Cannot verify next/link#default href, as |
| 162 | `NEXT-RSC-001` | [web/src/app/developers/page.tsx:1](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/developers/page.tsx#L1) | Unresolved nested view calls |
| 163 | `NEXT-RSC-001` | [web/src/app/page.tsx:1](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/app/page.tsx#L1) | Unresolved nested view calls |
| 164 | `PG-001` | [web/scripts/dev-local.ts:170](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/scripts/dev-local.ts#L170) | A condition decides whether pg#Client runs |
| 165 | `PG-004` | [web/scripts/dev-local.ts:170](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/scripts/dev-local.ts#L170) | A condition decides whether pg#Client runs |
| 166 | `PG-004` | [web/scripts/dev-local.ts:189](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/scripts/dev-local.ts#L189) | Unresolved condition argument of pg#Client |
| 167 | `PG-006` | [web/scripts/dev-local.ts:170](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/scripts/dev-local.ts#L170) | A condition decides whether pg#Client runs |
| 168 | `PG-006` | [web/scripts/dev-local.ts:189](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/scripts/dev-local.ts#L189) | Unresolved argument of pg#Client |
| 169 | `PG-008` | [web/scripts/dev-local.ts:170](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/scripts/dev-local.ts#L170) | A condition decides whether pg#Client runs |
| 170 | `PG-008` | [web/scripts/dev-local.ts:189](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/scripts/dev-local.ts#L189) | Cannot verify pg#Client text |
| 171 | `PG-010` | [web/scripts/dev-local.ts:170](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/scripts/dev-local.ts#L170) | A condition decides whether pg#Client runs |
| 172 | `PG-010` | [web/scripts/dev-local.ts:189](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/scripts/dev-local.ts#L189) | Unresolved condition argument of pg#Client |
| 173 | `REACT-005` | [web/src/components/shell/ViewerContext.tsx:23](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/shell/ViewerContext.tsx#L23) | Unresolved argument of react#useContext |
| 174 | `REACT-006` | [web/src/components/shell/AnnouncementBanner.tsx:235](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/components/shell/AnnouncementBanner.tsx#L235) | Unresolved argument of react#use |
| 175 | `REACT-013` | [web/src/lib/ui/hooks.ts:19](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/lib/ui/hooks.ts#L19) | Unresolved argument of react#useSyncExternalStore |
| 176 | `RESEND-004` | [web/src/lib/email/resend.ts:55](https://github.com/OfficialEseosa/panther-watch/blob/29cadf39e547f4da2ae86bcd017a586b88e661d5/web/src/lib/email/resend.ts#L55) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.3 | 0 | 501 | 158 | 3,175 |
| `react` | 19.3.0 | 0 | 271 | 3 | 0 |
| `zod` | 4.6.7 | 0 | 224 | 0 | 0 |
| `vitest` | 5.0.5 | 0 | 204 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 31 | 9 | 5 |
| `drizzle-orm` | 0.45.4 | 0 | 25 | 2 | 0 |
| `jose` | 6.2.13 | 0 | 17 | 3 | 0 |
| `@anthropic-ai/sdk` | 1.3.0 | 0 | 2 | 0 | 0 |
| `resend` | 6.34.1 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,276** | **176** | **3,180** |

<details>
<summary>Results by rule (80 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 1 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 20 | 0 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 4 | 0 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 1 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 3 | 1 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 5 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 9 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 4 | 1,506 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 68 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 1 | 4 | 1,507 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 44 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 20 | 2 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 5 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 18 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 7 | 70 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 7 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 13 | 64 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 26 | 12 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 11 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 22 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 238 | 2 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 77 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 72 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 21 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PG-001`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L673-L675) | 0 | 3 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-004`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 2 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 2 | 2 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 2 | 2 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 4 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 2 | 2 | 0 |
| [`PG-011`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L104-L113) | 0 | 3 | 0 | 0 |
| [`PG-014`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/connection-parameters.js#L110-L112) | 0 | 0 | 0 | 3 |
| [`PG-015`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L232-L247) | 0 | 3 | 0 | 0 |
| [`PG-016`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L799-L836) | 0 | 3 | 0 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 2 | 0 | 0 |
| [`PG-020`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L772-L777) | 0 | 4 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 1 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 1 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 3 | 0 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 9 | 1 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 10 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 66 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 34 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 141 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 23 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 127 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 2 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 46 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 5 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 8 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 8 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 60 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 15 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 22 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 110 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@electric-sql/pglite`, `@modelcontextprotocol/client`, `@modelcontextprotocol/server`, `@next/env`, `@playwright/test`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@vercel/analytics`, `@vercel/functions`, `@vercel/speed-insights`, `cheerio`, `drizzle-kit`, `eslint`, `eslint-config-next`, `mcp-handler`, `server-only`, `tsx`, `typescript`, `undici`, `unpdf`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/OfficialEseosa/panther-watch.git
cd panther-watch
git checkout 29cadf39e547f4da2ae86bcd017a586b88e661d5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
