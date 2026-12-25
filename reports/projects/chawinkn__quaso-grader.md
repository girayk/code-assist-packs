# chawinkn/quaso-grader

The scan reported no problems. 81 of the 1,044 checks stayed open.

| | |
|---|---|
| Project | [chawinkn/quaso-grader](https://github.com/chawinkn/quaso-grader) |
| Commit | [`8a88931`](https://github.com/chawinkn/quaso-grader/tree/8a889313f08c28f59f5f2a2ae654479f769020a6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 112 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,044 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 370 | The code follows the rule |
| Open | 81 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 593 | The rule does not concern this place or the installed version |
| **Total** | **1,044** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chawinkn__quaso-grader.csv](chawinkn__quaso-grader.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 31 | Another function builds it. |
| The call cannot be followed | 27 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 8 | It comes from other components or from a condition. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **81** | |

<details>
<summary>All 81 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/profile/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/profile/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/submissions/all/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/all/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/submissions/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-HANDLER-001` | [src/app/api/announcements/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L7) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [src/app/api/announcements/route.ts:32](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L32) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/announcements/route.ts:52](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L52) | Unresolved result flow for DELETE |
| 8 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 9 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 10 | `NEXT-HANDLER-001` | [src/app/api/auth/signup/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/signup/route.ts#L6) | Unresolved result flow for POST |
| 11 | `NEXT-HANDLER-001` | [src/app/api/config/\[key\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L7) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [src/app/api/config/\[key\]/route.ts:33](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L33) | Unresolved result flow for PUT |
| 13 | `NEXT-HANDLER-001` | [src/app/api/groups/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/groups/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [src/app/api/score/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L6) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [src/app/api/statement/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/statement/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [src/app/api/submissions/\[id\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/%5Bid%5D/route.ts#L7) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [src/app/api/submissions/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/route.ts#L7) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [src/app/api/tasks/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/tasks/\[id\]/route.ts:38](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L38) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/tasks/\[id\]/route.ts:65](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L65) | Unresolved result flow for PUT |
| 21 | `NEXT-HANDLER-001` | [src/app/api/tasks/\[id\]/route.ts:89](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L89) | Unresolved result flow for DELETE |
| 22 | `NEXT-HANDLER-001` | [src/app/api/tasks/groups/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [src/app/api/tasks/groups/\[id\]/route.ts:31](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L31) | Unresolved result flow for DELETE |
| 24 | `NEXT-HANDLER-001` | [src/app/api/tasks/groups/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L7) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [src/app/api/tasks/groups/route.ts:19](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L19) | Unresolved result flow for POST |
| 26 | `NEXT-HANDLER-001` | [src/app/api/tasks/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L7) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/tasks/route.ts:30](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L30) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/tasks/testcases/\[id\]/route.ts:5](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/testcases/%5Bid%5D/route.ts#L5) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [src/app/api/users/\[id\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L7) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [src/app/api/users/\[id\]/route.ts:35](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L35) | Unresolved result flow for DELETE |
| 31 | `NEXT-HANDLER-001` | [src/app/api/users/\[id\]/route.ts:66](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L66) | Unresolved result flow for PUT |
| 32 | `NEXT-HANDLER-001` | [src/app/api/users/route.ts:8](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L8) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [src/app/api/users/route.ts:20](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L20) | Unresolved result flow for PUT |
| 34 | `NEXT-ISR-001` | [src/app/api/announcements/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L7) | Unresolved invocation target |
| 35 | `NEXT-ISR-001` | [src/app/api/announcements/route.ts:32](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L32) | Unresolved invocation target |
| 36 | `NEXT-ISR-001` | [src/app/api/announcements/route.ts:52](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/announcements/route.ts#L52) | Unresolved invocation target |
| 37 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 38 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 39 | `NEXT-ISR-001` | [src/app/api/auth/signup/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/signup/route.ts#L6) | Unsupported invocation path |
| 40 | `NEXT-ISR-001` | [src/app/api/config/\[key\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L7) | Unresolved invocation target |
| 41 | `NEXT-ISR-001` | [src/app/api/config/\[key\]/route.ts:33](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/config/%5Bkey%5D/route.ts#L33) | Unresolved invocation target |
| 42 | `NEXT-ISR-001` | [src/app/api/groups/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/groups/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 43 | `NEXT-ISR-001` | [src/app/api/score/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L6) | Unresolved invocation target |
| 44 | `NEXT-ISR-001` | [src/app/api/statement/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/statement/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 45 | `NEXT-ISR-001` | [src/app/api/submissions/\[id\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/%5Bid%5D/route.ts#L7) | Unresolved invocation target |
| 46 | `NEXT-ISR-001` | [src/app/api/submissions/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/submissions/route.ts#L7) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [src/app/api/tasks/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [src/app/api/tasks/\[id\]/route.ts:38](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L38) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [src/app/api/tasks/\[id\]/route.ts:65](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L65) | Unresolved invocation target |
| 50 | `NEXT-ISR-001` | [src/app/api/tasks/\[id\]/route.ts:89](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/%5Bid%5D/route.ts#L89) | Unsupported invocation path |
| 51 | `NEXT-ISR-001` | [src/app/api/tasks/groups/\[id\]/route.ts:6](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L6) | Unresolved invocation target |
| 52 | `NEXT-ISR-001` | [src/app/api/tasks/groups/\[id\]/route.ts:31](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/%5Bid%5D/route.ts#L31) | Unresolved invocation target |
| 53 | `NEXT-ISR-001` | [src/app/api/tasks/groups/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L7) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [src/app/api/tasks/groups/route.ts:19](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/groups/route.ts#L19) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [src/app/api/tasks/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L7) | Unresolved invocation target |
| 56 | `NEXT-ISR-001` | [src/app/api/tasks/route.ts:30](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/route.ts#L30) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [src/app/api/tasks/testcases/\[id\]/route.ts:5](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/tasks/testcases/%5Bid%5D/route.ts#L5) | Unsupported invocation path |
| 58 | `NEXT-ISR-001` | [src/app/api/users/\[id\]/route.ts:7](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L7) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [src/app/api/users/\[id\]/route.ts:35](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L35) | Unresolved invocation target |
| 60 | `NEXT-ISR-001` | [src/app/api/users/\[id\]/route.ts:66](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/%5Bid%5D/route.ts#L66) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [src/app/api/users/route.ts:8](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L8) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [src/app/api/users/route.ts:20](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/users/route.ts#L20) | Unresolved invocation target |
| 63 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/page.tsx#L1) | Unresolved nested view calls |
| 64 | `NEXT-RSC-001` | [src/app/profile/\[id\]/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/profile/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 65 | `NEXT-RSC-001` | [src/app/submissions/all/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/all/page.tsx#L1) | Unresolved nested view calls |
| 66 | `NEXT-RSC-001` | [src/app/submissions/page.tsx:1](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/submissions/page.tsx#L1) | Unresolved nested view calls |
| 67 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 68 | `NEXTAUTH-003` | [src/proxy.ts:5](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/proxy.ts#L5) | Cannot verify next-auth/jwt#getToken req |
| 69 | `PRISMA-002` | [src/app/api/score/route.ts:11](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L11) | A condition decides whether @prisma/client#PrismaClient runs |
| 70 | `PRISMA-002` | [src/app/api/score/route.ts:28](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L28) | A condition decides whether @prisma/client#PrismaClient runs |
| 71 | `PRISMA-007` | [src/app/api/score/route.ts:11](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L11) | A condition decides whether @prisma/client#PrismaClient runs |
| 72 | `PRISMA-007` | [src/app/api/score/route.ts:28](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/app/api/score/route.ts#L28) | A condition decides whether @prisma/client#PrismaClient runs |
| 73 | `RHF-001` | [src/components/ui/form.tsx:40](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller render |
| 74 | `RHF-010` | [src/components/ui/form.tsx:40](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/ui/form.tsx#L40) | Cannot verify react-hook-form#Controller name |
| 75 | `TQ-TABLE-002` | [src/components/admin/AdminGroupTable.tsx:83](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/admin/AdminGroupTable.tsx#L83) | Cannot verify @tanstack/react-table#useTable features |
| 76 | `TQ-TABLE-002` | [src/components/admin/AdminTaskTable.tsx:76](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/admin/AdminTaskTable.tsx#L76) | Cannot verify @tanstack/react-table#useTable features |
| 77 | `TQ-TABLE-002` | [src/components/admin/AdminUserTable.tsx:71](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/admin/AdminUserTable.tsx#L71) | Cannot verify @tanstack/react-table#useTable features |
| 78 | `TQ-TABLE-002` | [src/components/result/Resultstable.tsx:26](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/result/Resultstable.tsx#L26) | Cannot verify @tanstack/react-table#useTable features |
| 79 | `TQ-TABLE-002` | [src/components/scoreboard/ScoreboardTable.tsx:54](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/scoreboard/ScoreboardTable.tsx#L54) | Cannot verify @tanstack/react-table#useTable features |
| 80 | `TQ-TABLE-002` | [src/components/submission/Submissionstable.tsx:45](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/submission/Submissionstable.tsx#L45) | Cannot verify @tanstack/react-table#useTable features |
| 81 | `TQ-TABLE-002` | [src/components/task/Taskstable.tsx:56](https://github.com/chawinkn/quaso-grader/blob/8a889313f08c28f59f5f2a2ae654479f769020a6/src/components/task/Taskstable.tsx#L56) | Cannot verify @tanstack/react-table#useTable features |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.0 | 0 | 173 | 66 | 593 |
| `zod` | 4.6.6 | 0 | 66 | 0 | 0 |
| `react-hook-form` | 7.90.0 | 0 | 61 | 2 | 0 |
| `@tanstack/react-table` | 9.2.8 | 0 | 30 | 7 | 0 |
| `@prisma/client` | 7.10.0 | 0 | 25 | 4 | 0 |
| `react` | 19.3.0 | 0 | 12 | 0 | 0 |
| `next-auth` | 4.24.15 | 0 | 3 | 2 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **370** | **81** | **593** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 232 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 33 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 232 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 34 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 13 | 4 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 11 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 29 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 29 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 42 | 0 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 19 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 46 | 4 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 29 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 35 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 18 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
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

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chawinkn/quaso-grader.git
cd quaso-grader
git checkout 8a889313f08c28f59f5f2a2ae654479f769020a6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
