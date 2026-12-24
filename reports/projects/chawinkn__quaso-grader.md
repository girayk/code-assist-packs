# chawinkn/quaso-grader

The scan reported no problems. 253 of the 1,044 checks stayed open.

| | |
|---|---|
| Project | [chawinkn/quaso-grader](https://github.com/chawinkn/quaso-grader) |
| Commit | [`8a88931`](https://github.com/chawinkn/quaso-grader/tree/8a889313f08c28f59f5f2a2ae654479f769020a6) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 112 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,044 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 240 | The code follows the rule |
| Open | 253 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 551 | The rule does not concern this place or the installed version |
| **Total** | **1,044** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chawinkn__quaso-grader.csv](chawinkn__quaso-grader.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 130 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 66 | Another function builds it. |
| The call cannot be followed | 27 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 8 | It comes from other components or from a condition. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| **Total** | **253** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.js:2](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/next.config.js#L2))

<details>
<summary>All 253 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [src/app/api/announcements/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L1) | - |
| 2 | `NEXT-APP-001` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | - |
| 3 | `NEXT-APP-001` | [src/app/api/auth/signup/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/signup/route.ts#L1) | - |
| 4 | `NEXT-APP-001` | [src/app/api/config/\[key\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L1) | - |
| 5 | `NEXT-APP-001` | [src/app/api/groups/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/groups/%5Bid%5D/route.ts#L1) | - |
| 6 | `NEXT-APP-001` | [src/app/api/score/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L1) | - |
| 7 | `NEXT-APP-001` | [src/app/api/statement/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/statement/%5Bid%5D/route.ts#L1) | - |
| 8 | `NEXT-APP-001` | [src/app/api/submissions/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/%5Bid%5D/route.ts#L1) | - |
| 9 | `NEXT-APP-001` | [src/app/api/submissions/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/route.ts#L1) | - |
| 10 | `NEXT-APP-001` | [src/app/api/tasks/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L1) | - |
| 11 | `NEXT-APP-001` | [src/app/api/tasks/groups/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L1) | - |
| 12 | `NEXT-APP-001` | [src/app/api/tasks/groups/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L1) | - |
| 13 | `NEXT-APP-001` | [src/app/api/tasks/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L1) | - |
| 14 | `NEXT-APP-001` | [src/app/api/tasks/testcases/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/testcases/%5Bid%5D/route.ts#L1) | - |
| 15 | `NEXT-APP-001` | [src/app/api/users/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L1) | - |
| 16 | `NEXT-APP-001` | [src/app/api/users/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L1) | - |
| 17 | `NEXT-APP-001` | [src/app/dashboard/general/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/general/page.tsx#L1) | - |
| 18 | `NEXT-APP-001` | [src/app/dashboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/page.tsx#L1) | - |
| 19 | `NEXT-APP-001` | [src/app/dashboard/tasks/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/%5Bid%5D/page.tsx#L1) | - |
| 20 | `NEXT-APP-001` | [src/app/dashboard/tasks/create/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/create/%5Bid%5D/page.tsx#L1) | - |
| 21 | `NEXT-APP-001` | [src/app/dashboard/tasks/edit/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/edit/%5Bid%5D/page.tsx#L1) | - |
| 22 | `NEXT-APP-001` | [src/app/dashboard/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/page.tsx#L1) | - |
| 23 | `NEXT-APP-001` | [src/app/dashboard/users/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/users/page.tsx#L1) | - |
| 24 | `NEXT-APP-001` | [src/app/login/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/login/page.tsx#L1) | - |
| 25 | `NEXT-APP-001` | [src/app/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/page.tsx#L1) | - |
| 26 | `NEXT-APP-001` | [src/app/profile/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/profile/%5Bid%5D/page.tsx#L1) | - |
| 27 | `NEXT-APP-001` | [src/app/register/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/register/page.tsx#L1) | - |
| 28 | `NEXT-APP-001` | [src/app/scoreboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/scoreboard/page.tsx#L1) | - |
| 29 | `NEXT-APP-001` | [src/app/submissions/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/%5Bid%5D/page.tsx#L1) | - |
| 30 | `NEXT-APP-001` | [src/app/submissions/all/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/all/page.tsx#L1) | - |
| 31 | `NEXT-APP-001` | [src/app/submissions/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/page.tsx#L1) | - |
| 32 | `NEXT-APP-001` | [src/app/tasks/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/%5Bid%5D/page.tsx#L1) | - |
| 33 | `NEXT-APP-001` | [src/app/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/page.tsx#L1) | - |
| 34 | `NEXT-CLIENT-001` | [src/app/login/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/login/page.tsx#L1) | - |
| 35 | `NEXT-CLIENT-001` | [src/app/login/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/login/page.tsx#L1) | - |
| 36 | `NEXT-CLIENT-001` | [src/app/register/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/register/page.tsx#L1) | - |
| 37 | `NEXT-CLIENT-001` | [src/app/register/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/register/page.tsx#L1) | - |
| 38 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 39 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/next.config.js#L1) | Unresolved configuration field distDir |
| 40 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/next.config.js#L1) | Unresolved configuration field basePath |
| 41 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/next.config.js#L1) | Unresolved configuration combination |
| 42 | `NEXT-FETCH-001` | [src/app/dashboard/general/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/general/page.tsx#L1) | - |
| 43 | `NEXT-FETCH-001` | [src/app/dashboard/layout.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/layout.tsx#L1) | - |
| 44 | `NEXT-FETCH-001` | [src/app/dashboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/page.tsx#L1) | - |
| 45 | `NEXT-FETCH-001` | [src/app/dashboard/tasks/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/%5Bid%5D/page.tsx#L1) | - |
| 46 | `NEXT-FETCH-001` | [src/app/dashboard/tasks/create/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/create/%5Bid%5D/page.tsx#L1) | - |
| 47 | `NEXT-FETCH-001` | [src/app/dashboard/tasks/edit/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/edit/%5Bid%5D/page.tsx#L1) | - |
| 48 | `NEXT-FETCH-001` | [src/app/dashboard/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/page.tsx#L1) | - |
| 49 | `NEXT-FETCH-001` | [src/app/dashboard/users/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/users/page.tsx#L1) | - |
| 50 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/layout.tsx#L1) | - |
| 51 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/page.tsx#L1) | Unresolved nested view calls |
| 52 | `NEXT-FETCH-001` | [src/app/profile/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/profile/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 53 | `NEXT-FETCH-001` | [src/app/scoreboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/scoreboard/page.tsx#L1) | - |
| 54 | `NEXT-FETCH-001` | [src/app/submissions/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/%5Bid%5D/page.tsx#L1) | - |
| 55 | `NEXT-FETCH-001` | [src/app/submissions/all/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/all/page.tsx#L1) | Unresolved nested view calls |
| 56 | `NEXT-FETCH-001` | [src/app/submissions/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/page.tsx#L1) | Unresolved nested view calls |
| 57 | `NEXT-FETCH-001` | [src/app/tasks/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/%5Bid%5D/page.tsx#L1) | - |
| 58 | `NEXT-FETCH-001` | [src/app/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/page.tsx#L1) | - |
| 59 | `NEXT-GROUP-001` | [src/app/dashboard/general/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/general/page.tsx#L1) | - |
| 60 | `NEXT-GROUP-001` | [src/app/dashboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/page.tsx#L1) | - |
| 61 | `NEXT-GROUP-001` | [src/app/dashboard/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/page.tsx#L1) | - |
| 62 | `NEXT-GROUP-001` | [src/app/dashboard/users/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/users/page.tsx#L1) | - |
| 63 | `NEXT-GROUP-001` | [src/app/login/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/login/page.tsx#L1) | - |
| 64 | `NEXT-GROUP-001` | [src/app/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/page.tsx#L1) | - |
| 65 | `NEXT-GROUP-001` | [src/app/register/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/register/page.tsx#L1) | - |
| 66 | `NEXT-GROUP-001` | [src/app/scoreboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/scoreboard/page.tsx#L1) | - |
| 67 | `NEXT-GROUP-001` | [src/app/submissions/all/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/all/page.tsx#L1) | - |
| 68 | `NEXT-GROUP-001` | [src/app/submissions/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/page.tsx#L1) | - |
| 69 | `NEXT-GROUP-001` | [src/app/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/page.tsx#L1) | - |
| 70 | `NEXT-HANDLER-001` | [src/app/api/announcements/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L7) | Unresolved result flow for GET |
| 71 | `NEXT-HANDLER-001` | [src/app/api/announcements/route.ts:32](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L32) | Unresolved result flow for POST |
| 72 | `NEXT-HANDLER-001` | [src/app/api/announcements/route.ts:52](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L52) | Unresolved result flow for DELETE |
| 73 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 74 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 75 | `NEXT-HANDLER-001` | [src/app/api/auth/signup/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/signup/route.ts#L6) | Unresolved result flow for POST |
| 76 | `NEXT-HANDLER-001` | [src/app/api/config/\[key\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L7) | Unresolved result flow for GET |
| 77 | `NEXT-HANDLER-001` | [src/app/api/config/\[key\]/route.ts:33](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L33) | Unresolved result flow for PUT |
| 78 | `NEXT-HANDLER-001` | [src/app/api/groups/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/groups/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [src/app/api/score/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L6) | Unresolved result flow for GET |
| 80 | `NEXT-HANDLER-001` | [src/app/api/statement/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/statement/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 81 | `NEXT-HANDLER-001` | [src/app/api/submissions/\[id\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/%5Bid%5D/route.ts#L7) | Unresolved result flow for GET |
| 82 | `NEXT-HANDLER-001` | [src/app/api/submissions/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/route.ts#L7) | Unresolved result flow for POST |
| 83 | `NEXT-HANDLER-001` | [src/app/api/tasks/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 84 | `NEXT-HANDLER-001` | [src/app/api/tasks/\[id\]/route.ts:38](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L38) | Unresolved result flow for POST |
| 85 | `NEXT-HANDLER-001` | [src/app/api/tasks/\[id\]/route.ts:65](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L65) | Unresolved result flow for PUT |
| 86 | `NEXT-HANDLER-001` | [src/app/api/tasks/\[id\]/route.ts:89](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L89) | Unresolved result flow for DELETE |
| 87 | `NEXT-HANDLER-001` | [src/app/api/tasks/groups/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 88 | `NEXT-HANDLER-001` | [src/app/api/tasks/groups/\[id\]/route.ts:31](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L31) | Unresolved result flow for DELETE |
| 89 | `NEXT-HANDLER-001` | [src/app/api/tasks/groups/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L7) | Unresolved result flow for GET |
| 90 | `NEXT-HANDLER-001` | [src/app/api/tasks/groups/route.ts:19](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L19) | Unresolved result flow for POST |
| 91 | `NEXT-HANDLER-001` | [src/app/api/tasks/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L7) | Unresolved result flow for GET |
| 92 | `NEXT-HANDLER-001` | [src/app/api/tasks/route.ts:30](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L30) | Unresolved result flow for POST |
| 93 | `NEXT-HANDLER-001` | [src/app/api/tasks/testcases/\[id\]/route.ts:5](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/testcases/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 94 | `NEXT-HANDLER-001` | [src/app/api/users/\[id\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L7) | Unresolved result flow for GET |
| 95 | `NEXT-HANDLER-001` | [src/app/api/users/\[id\]/route.ts:35](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L35) | Unresolved result flow for DELETE |
| 96 | `NEXT-HANDLER-001` | [src/app/api/users/\[id\]/route.ts:66](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L66) | Unresolved result flow for PUT |
| 97 | `NEXT-HANDLER-001` | [src/app/api/users/route.ts:8](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L8) | Unresolved result flow for GET |
| 98 | `NEXT-HANDLER-001` | [src/app/api/users/route.ts:20](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L20) | Unresolved result flow for PUT |
| 99 | `NEXT-ISR-001` | [src/app/api/announcements/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L7) | Unresolved invocation target |
| 100 | `NEXT-ISR-001` | [src/app/api/announcements/route.ts:32](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L32) | Unresolved invocation target |
| 101 | `NEXT-ISR-001` | [src/app/api/announcements/route.ts:52](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L52) | Unresolved invocation target |
| 102 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 103 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 104 | `NEXT-ISR-001` | [src/app/api/auth/signup/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/signup/route.ts#L6) | Unsupported invocation path |
| 105 | `NEXT-ISR-001` | [src/app/api/config/\[key\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L7) | Unresolved invocation target |
| 106 | `NEXT-ISR-001` | [src/app/api/config/\[key\]/route.ts:33](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L33) | Unresolved invocation target |
| 107 | `NEXT-ISR-001` | [src/app/api/groups/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/groups/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 108 | `NEXT-ISR-001` | [src/app/api/score/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L6) | Unresolved invocation target |
| 109 | `NEXT-ISR-001` | [src/app/api/statement/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/statement/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 110 | `NEXT-ISR-001` | [src/app/api/submissions/\[id\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/%5Bid%5D/route.ts#L7) | Unresolved invocation target |
| 111 | `NEXT-ISR-001` | [src/app/api/submissions/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/route.ts#L7) | Unresolved invocation target |
| 112 | `NEXT-ISR-001` | [src/app/api/tasks/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 113 | `NEXT-ISR-001` | [src/app/api/tasks/\[id\]/route.ts:38](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L38) | Unresolved invocation target |
| 114 | `NEXT-ISR-001` | [src/app/api/tasks/\[id\]/route.ts:65](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L65) | Unresolved invocation target |
| 115 | `NEXT-ISR-001` | [src/app/api/tasks/\[id\]/route.ts:89](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L89) | Unsupported invocation path |
| 116 | `NEXT-ISR-001` | [src/app/api/tasks/groups/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 117 | `NEXT-ISR-001` | [src/app/api/tasks/groups/\[id\]/route.ts:31](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L31) | Unresolved invocation target |
| 118 | `NEXT-ISR-001` | [src/app/api/tasks/groups/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L7) | Unresolved invocation target |
| 119 | `NEXT-ISR-001` | [src/app/api/tasks/groups/route.ts:19](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L19) | Unresolved invocation target |
| 120 | `NEXT-ISR-001` | [src/app/api/tasks/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L7) | Unresolved invocation target |
| 121 | `NEXT-ISR-001` | [src/app/api/tasks/route.ts:30](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L30) | Unresolved invocation target |
| 122 | `NEXT-ISR-001` | [src/app/api/tasks/testcases/\[id\]/route.ts:5](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/testcases/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 123 | `NEXT-ISR-001` | [src/app/api/users/\[id\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L7) | Unresolved invocation target |
| 124 | `NEXT-ISR-001` | [src/app/api/users/\[id\]/route.ts:35](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L35) | Unresolved invocation target |
| 125 | `NEXT-ISR-001` | [src/app/api/users/\[id\]/route.ts:66](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L66) | Unresolved invocation target |
| 126 | `NEXT-ISR-001` | [src/app/api/users/route.ts:8](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L8) | Unresolved invocation target |
| 127 | `NEXT-ISR-001` | [src/app/api/users/route.ts:20](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L20) | Unresolved invocation target |
| 128 | `NEXT-LAYOUT-001` | [src/app/layout.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/layout.tsx#L1) | - |
| 129 | `NEXT-LOADING-001` | [src/app/loading.tsx:3](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/loading.tsx#L3) | - |
| 130 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/next.config.js#L1) | Unresolved configuration combination |
| 131 | `NEXT-META-001` | [src/app/dashboard/general/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/general/page.tsx#L1) | - |
| 132 | `NEXT-META-001` | [src/app/dashboard/layout.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/layout.tsx#L1) | - |
| 133 | `NEXT-META-001` | [src/app/dashboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/page.tsx#L1) | - |
| 134 | `NEXT-META-001` | [src/app/dashboard/tasks/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/%5Bid%5D/page.tsx#L1) | - |
| 135 | `NEXT-META-001` | [src/app/dashboard/tasks/create/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/create/%5Bid%5D/page.tsx#L1) | - |
| 136 | `NEXT-META-001` | [src/app/dashboard/tasks/edit/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/edit/%5Bid%5D/page.tsx#L1) | - |
| 137 | `NEXT-META-001` | [src/app/dashboard/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/page.tsx#L1) | - |
| 138 | `NEXT-META-001` | [src/app/dashboard/users/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/users/page.tsx#L1) | - |
| 139 | `NEXT-META-001` | [src/app/layout.tsx:27](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/layout.tsx#L27) | - |
| 140 | `NEXT-META-001` | [src/app/login/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/login/page.tsx#L1) | - |
| 141 | `NEXT-META-001` | [src/app/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/page.tsx#L1) | - |
| 142 | `NEXT-META-001` | [src/app/profile/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/profile/%5Bid%5D/page.tsx#L1) | - |
| 143 | `NEXT-META-001` | [src/app/register/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/register/page.tsx#L1) | - |
| 144 | `NEXT-META-001` | [src/app/scoreboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/scoreboard/page.tsx#L1) | - |
| 145 | `NEXT-META-001` | [src/app/submissions/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/%5Bid%5D/page.tsx#L1) | - |
| 146 | `NEXT-META-001` | [src/app/submissions/all/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/all/page.tsx#L1) | - |
| 147 | `NEXT-META-001` | [src/app/submissions/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/page.tsx#L1) | - |
| 148 | `NEXT-META-001` | [src/app/tasks/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/%5Bid%5D/page.tsx#L1) | - |
| 149 | `NEXT-META-001` | [src/app/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/page.tsx#L1) | - |
| 150 | `NEXT-PROXY-001` | [src/proxy.ts:4](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/proxy.ts#L4) | - |
| 151 | `NEXT-PROXY-002` | [src/proxy.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/proxy.ts#L1) | - |
| 152 | `NEXT-RSC-001` | [src/app/api/announcements/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L1) | - |
| 153 | `NEXT-RSC-001` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | - |
| 154 | `NEXT-RSC-001` | [src/app/api/auth/signup/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/signup/route.ts#L1) | - |
| 155 | `NEXT-RSC-001` | [src/app/api/config/\[key\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L1) | - |
| 156 | `NEXT-RSC-001` | [src/app/api/groups/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/groups/%5Bid%5D/route.ts#L1) | - |
| 157 | `NEXT-RSC-001` | [src/app/api/score/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L1) | - |
| 158 | `NEXT-RSC-001` | [src/app/api/statement/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/statement/%5Bid%5D/route.ts#L1) | - |
| 159 | `NEXT-RSC-001` | [src/app/api/submissions/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/%5Bid%5D/route.ts#L1) | - |
| 160 | `NEXT-RSC-001` | [src/app/api/submissions/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/route.ts#L1) | - |
| 161 | `NEXT-RSC-001` | [src/app/api/tasks/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L1) | - |
| 162 | `NEXT-RSC-001` | [src/app/api/tasks/groups/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L1) | - |
| 163 | `NEXT-RSC-001` | [src/app/api/tasks/groups/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L1) | - |
| 164 | `NEXT-RSC-001` | [src/app/api/tasks/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L1) | - |
| 165 | `NEXT-RSC-001` | [src/app/api/tasks/testcases/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/testcases/%5Bid%5D/route.ts#L1) | - |
| 166 | `NEXT-RSC-001` | [src/app/api/users/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L1) | - |
| 167 | `NEXT-RSC-001` | [src/app/api/users/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L1) | - |
| 168 | `NEXT-RSC-001` | [src/app/dashboard/general/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/general/page.tsx#L1) | - |
| 169 | `NEXT-RSC-001` | [src/app/dashboard/layout.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/layout.tsx#L1) | - |
| 170 | `NEXT-RSC-001` | [src/app/dashboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/page.tsx#L1) | - |
| 171 | `NEXT-RSC-001` | [src/app/dashboard/tasks/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/%5Bid%5D/page.tsx#L1) | - |
| 172 | `NEXT-RSC-001` | [src/app/dashboard/tasks/create/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/create/%5Bid%5D/page.tsx#L1) | - |
| 173 | `NEXT-RSC-001` | [src/app/dashboard/tasks/edit/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/edit/%5Bid%5D/page.tsx#L1) | - |
| 174 | `NEXT-RSC-001` | [src/app/dashboard/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/page.tsx#L1) | - |
| 175 | `NEXT-RSC-001` | [src/app/dashboard/users/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/users/page.tsx#L1) | - |
| 176 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/layout.tsx#L1) | - |
| 177 | `NEXT-RSC-001` | [src/app/loading.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/loading.tsx#L1) | - |
| 178 | `NEXT-RSC-001` | [src/app/not-found.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/not-found.tsx#L1) | - |
| 179 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/page.tsx#L1) | Unresolved nested view calls |
| 180 | `NEXT-RSC-001` | [src/app/profile/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/profile/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 181 | `NEXT-RSC-001` | [src/app/scoreboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/scoreboard/page.tsx#L1) | - |
| 182 | `NEXT-RSC-001` | [src/app/submissions/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/%5Bid%5D/page.tsx#L1) | - |
| 183 | `NEXT-RSC-001` | [src/app/submissions/all/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/all/page.tsx#L1) | Unresolved nested view calls |
| 184 | `NEXT-RSC-001` | [src/app/submissions/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/page.tsx#L1) | Unresolved nested view calls |
| 185 | `NEXT-RSC-001` | [src/app/tasks/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/%5Bid%5D/page.tsx#L1) | - |
| 186 | `NEXT-RSC-001` | [src/app/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/page.tsx#L1) | - |
| 187 | `NEXT-RSC-001` | [src/components/admin/AdminUserPanel.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/admin/AdminUserPanel.tsx#L1) | - |
| 188 | `NEXT-RSC-001` | [src/components/announcement/Announcement.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/announcement/Announcement.tsx#L1) | - |
| 189 | `NEXT-RSC-001` | [src/components/common/Footer.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/common/Footer.tsx#L1) | - |
| 190 | `NEXT-RSC-001` | [src/components/skeletons.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/skeletons.tsx#L1) | - |
| 191 | `NEXT-RSC-001` | [src/components/ui/badge.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/ui/badge.tsx#L1) | - |
| 192 | `NEXT-RSC-001` | [src/components/ui/button.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/ui/button.tsx#L1) | - |
| 193 | `NEXT-RSC-001` | [src/components/ui/skeleton.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/ui/skeleton.tsx#L1) | - |
| 194 | `NEXT-RSC-001` | [src/lib/auth.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/lib/auth.ts#L1) | - |
| 195 | `NEXT-RSC-001` | [src/lib/compress.ts:3](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/lib/compress.ts#L3) | - |
| 196 | `NEXT-RSC-001` | [src/lib/prisma.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/lib/prisma.ts#L1) | - |
| 197 | `NEXT-RSC-001` | [src/lib/session.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/lib/session.ts#L1) | - |
| 198 | `NEXT-RSC-001` | [src/lib/utils.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/lib/utils.ts#L1) | - |
| 199 | `NEXT-RSC-001` | [src/proxy.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/proxy.ts#L1) | - |
| 200 | `NEXT-RSC-001` | [src/svg/Logo.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/svg/Logo.tsx#L1) | - |
| 201 | `NEXT-RSC-001` | [src/utils/apiResponse.ts:3](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/utils/apiResponse.ts#L3) | - |
| 202 | `NEXT-RUNTIME-002` | [src/app/api/announcements/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L1) | Unresolved file contract |
| 203 | `NEXT-RUNTIME-002` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved file contract |
| 204 | `NEXT-RUNTIME-002` | [src/app/api/auth/signup/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/signup/route.ts#L1) | Unresolved file contract |
| 205 | `NEXT-RUNTIME-002` | [src/app/api/config/\[key\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L1) | Unresolved file contract |
| 206 | `NEXT-RUNTIME-002` | [src/app/api/groups/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/groups/%5Bid%5D/route.ts#L1) | Unresolved file contract |
| 207 | `NEXT-RUNTIME-002` | [src/app/api/score/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L1) | Unresolved file contract |
| 208 | `NEXT-RUNTIME-002` | [src/app/api/statement/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/statement/%5Bid%5D/route.ts#L1) | Unresolved file contract |
| 209 | `NEXT-RUNTIME-002` | [src/app/api/submissions/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/%5Bid%5D/route.ts#L1) | Unresolved file contract |
| 210 | `NEXT-RUNTIME-002` | [src/app/api/submissions/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/route.ts#L1) | Unresolved file contract |
| 211 | `NEXT-RUNTIME-002` | [src/app/api/tasks/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L1) | Unresolved file contract |
| 212 | `NEXT-RUNTIME-002` | [src/app/api/tasks/groups/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L1) | Unresolved file contract |
| 213 | `NEXT-RUNTIME-002` | [src/app/api/tasks/groups/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L1) | Unresolved file contract |
| 214 | `NEXT-RUNTIME-002` | [src/app/api/tasks/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L1) | Unresolved file contract |
| 215 | `NEXT-RUNTIME-002` | [src/app/api/tasks/testcases/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/testcases/%5Bid%5D/route.ts#L1) | Unresolved file contract |
| 216 | `NEXT-RUNTIME-002` | [src/app/api/users/\[id\]/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L1) | Unresolved file contract |
| 217 | `NEXT-RUNTIME-002` | [src/app/api/users/route.ts:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L1) | Unresolved file contract |
| 218 | `NEXT-RUNTIME-002` | [src/app/dashboard/general/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/general/page.tsx#L1) | Unresolved file contract |
| 219 | `NEXT-RUNTIME-002` | [src/app/dashboard/layout.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/layout.tsx#L1) | Unresolved file contract |
| 220 | `NEXT-RUNTIME-002` | [src/app/dashboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/page.tsx#L1) | Unresolved file contract |
| 221 | `NEXT-RUNTIME-002` | [src/app/dashboard/tasks/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/%5Bid%5D/page.tsx#L1) | Unresolved file contract |
| 222 | `NEXT-RUNTIME-002` | [src/app/dashboard/tasks/create/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/create/%5Bid%5D/page.tsx#L1) | Unresolved file contract |
| 223 | `NEXT-RUNTIME-002` | [src/app/dashboard/tasks/edit/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/edit/%5Bid%5D/page.tsx#L1) | Unresolved file contract |
| 224 | `NEXT-RUNTIME-002` | [src/app/dashboard/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/tasks/page.tsx#L1) | Unresolved file contract |
| 225 | `NEXT-RUNTIME-002` | [src/app/dashboard/users/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/dashboard/users/page.tsx#L1) | Unresolved file contract |
| 226 | `NEXT-RUNTIME-002` | [src/app/layout.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/layout.tsx#L1) | Unresolved file contract |
| 227 | `NEXT-RUNTIME-002` | [src/app/login/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/login/page.tsx#L1) | Unresolved file contract |
| 228 | `NEXT-RUNTIME-002` | [src/app/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/page.tsx#L1) | Unresolved file contract |
| 229 | `NEXT-RUNTIME-002` | [src/app/profile/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/profile/%5Bid%5D/page.tsx#L1) | Unresolved file contract |
| 230 | `NEXT-RUNTIME-002` | [src/app/register/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/register/page.tsx#L1) | Unresolved file contract |
| 231 | `NEXT-RUNTIME-002` | [src/app/scoreboard/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/scoreboard/page.tsx#L1) | Unresolved file contract |
| 232 | `NEXT-RUNTIME-002` | [src/app/submissions/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/%5Bid%5D/page.tsx#L1) | Unresolved file contract |
| 233 | `NEXT-RUNTIME-002` | [src/app/submissions/all/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/all/page.tsx#L1) | Unresolved file contract |
| 234 | `NEXT-RUNTIME-002` | [src/app/submissions/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/page.tsx#L1) | Unresolved file contract |
| 235 | `NEXT-RUNTIME-002` | [src/app/tasks/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/%5Bid%5D/page.tsx#L1) | Unresolved file contract |
| 236 | `NEXT-RUNTIME-002` | [src/app/tasks/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/tasks/page.tsx#L1) | Unresolved file contract |
| 237 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/next.config.js#L1) | Unresolved configuration field target |
| 238 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 239 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 240 | `NEXTAUTH-003` | [src/proxy.ts:5](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/proxy.ts#L5) | Cannot verify next-auth/jwt#getToken req |
| 241 | `PRISMA-002` | [src/app/api/score/route.ts:11](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L11) | Unresolved argument of @prisma/client#PrismaClient |
| 242 | `PRISMA-002` | [src/app/api/score/route.ts:28](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L28) | Unresolved argument of @prisma/client#PrismaClient |
| 243 | `PRISMA-007` | [src/app/api/score/route.ts:11](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L11) | Unresolved argument of @prisma/client#PrismaClient |
| 244 | `PRISMA-007` | [src/app/api/score/route.ts:28](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L28) | Unresolved argument of @prisma/client#PrismaClient |
| 245 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 246 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 247 | `TQ-TABLE-002` | [src/components/admin/AdminGroupTable.tsx:83](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/admin/AdminGroupTable.tsx#L83) | Cannot verify @tanstack/react-table#useTable features |
| 248 | `TQ-TABLE-002` | [src/components/admin/AdminTaskTable.tsx:76](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/admin/AdminTaskTable.tsx#L76) | Cannot verify @tanstack/react-table#useTable features |
| 249 | `TQ-TABLE-002` | [src/components/admin/AdminUserTable.tsx:71](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/admin/AdminUserTable.tsx#L71) | Cannot verify @tanstack/react-table#useTable features |
| 250 | `TQ-TABLE-002` | [src/components/result/Resultstable.tsx:26](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/result/Resultstable.tsx#L26) | Cannot verify @tanstack/react-table#useTable features |
| 251 | `TQ-TABLE-002` | [src/components/scoreboard/ScoreboardTable.tsx:54](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/scoreboard/ScoreboardTable.tsx#L54) | Cannot verify @tanstack/react-table#useTable features |
| 252 | `TQ-TABLE-002` | [src/components/submission/Submissionstable.tsx:45](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/submission/Submissionstable.tsx#L45) | Cannot verify @tanstack/react-table#useTable features |
| 253 | `TQ-TABLE-002` | [src/components/task/Taskstable.tsx:56](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/task/Taskstable.tsx#L56) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.0 | 0 | 43 | 238 | 551 |
| `zod` | 4.6.6 | 0 | 66 | 0 | 0 |
| `react-hook-form` | 7.90.0 | 0 | 61 | 2 | 0 |
| `@tanstack/react-table` | 9.2.8 | 0 | 30 | 7 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 25 | 4 | 0 |
| `react` | 19.3.0 | 0 | 12 | 0 | 0 |
| `next-auth` | 4.24.15 | 0 | 3 | 2 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **240** | **253** | **551** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 232 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 33 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 232 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 4 | 34 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 17 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 11 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 29 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 29 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 42 | 0 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 19 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 50 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 29 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 35 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 18 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 2 | 0 | 0 |
| [`PRISMA-002`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) | 0 | 5 | 2 | 0 |
| [`PRISMA-006`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/package.json#L118-L120) | 0 | 1 | 0 | 0 |
| [`PRISMA-007`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L719-L735) | 0 | 5 | 2 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-014`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/core/request/createPrismaPromise.ts#L24-L74) | 0 | 7 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 12 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 12 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 12 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 12 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 12 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 7 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 7 | 0 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 1 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 7 | 0 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 7 | 0 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 7 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 9 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 9 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 17 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 26 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hookform/resolvers`, `@monaco-editor/react`, `@prisma/adapter-pg`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-checkbox`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-icons`, `@radix-ui/react-label`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-progress`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/bcrypt`, `@types/node`, `@types/react`, `@types/react-dom`, `bcrypt`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `geist`, `jszip`, `lucide-react`, `monaco-editor`, `next-themes`, `prism-react-renderer`, `prisma`, `react-hot-toast`, `react-markdown`, `rehype-external-links`, `rehype-sanitize`, `remark-gfm`, `swr`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chawinkn/quaso-grader.git
cd quaso-grader
git checkout 8a889313f08c28f59f5f2a2ae654479f769020a6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
