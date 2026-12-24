# chiragverma11/askdit

The scan reported no problems. 252 of the 1,756 checks stayed open.

| | |
|---|---|
| Project | [chiragverma11/askdit](https://github.com/chiragverma11/askdit) |
| Commit | [`c923962`](https://github.com/chiragverma11/askdit/tree/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 196 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,756 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 281 | The code follows the rule |
| Open | 252 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,223 | The rule does not concern this place or the installed version |
| **Total** | **1,756** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chiragverma11__askdit.csv](chiragverma11__askdit.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 180 | Usually a project-wide gap, listed below, keeps these checks open. |
| An export or result cannot be read | 37 | Another function builds it. |
| A value cannot be read with certainty | 17 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **252** | |

The scan also recorded these project-wide gaps:

- Cannot resolve configuration ([next.config.js:2](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/next.config.js#L2))

<details>
<summary>All 252 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [src/app/(auth)/sign-in/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-in/page.tsx#L1) | - |
| 2 | `NEXT-APP-001` | [src/app/(auth)/sign-up/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-up/page.tsx#L1) | - |
| 3 | `NEXT-APP-001` | [src/app/@authModal/(.)sign-in/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%40authModal/%28.%29sign-in/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [src/app/@authModal/(.)sign-up/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%40authModal/%28.%29sign-up/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [src/app/answer/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/answer/page.tsx#L1) | - |
| 6 | `NEXT-APP-001` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | - |
| 7 | `NEXT-APP-001` | [src/app/api/imagekit/authparameters/route.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/imagekit/authparameters/route.ts#L1) | - |
| 8 | `NEXT-APP-001` | [src/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/trpc/%5Btrpc%5D/route.ts#L1) | - |
| 9 | `NEXT-APP-001` | [src/app/communities/create/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/create/page.tsx#L1) | - |
| 10 | `NEXT-APP-001` | [src/app/communities/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [src/app/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/page.tsx#L1) | - |
| 12 | `NEXT-APP-001` | [src/app/popular/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/popular/page.tsx#L1) | - |
| 13 | `NEXT-APP-001` | [src/app/r/\[slug\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/page.tsx#L1) | - |
| 14 | `NEXT-APP-001` | [src/app/r/\[slug\]/post/\[postId\]/comment/\[commentId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/comment/%5BcommentId%5D/page.tsx#L1) | - |
| 15 | `NEXT-APP-001` | [src/app/r/\[slug\]/post/\[postId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/page.tsx#L1) | - |
| 16 | `NEXT-APP-001` | [src/app/r/\[slug\]/submit/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/submit/page.tsx#L1) | - |
| 17 | `NEXT-APP-001` | [src/app/search/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/search/page.tsx#L1) | - |
| 18 | `NEXT-APP-001` | [src/app/settings/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/page.tsx#L1) | - |
| 19 | `NEXT-APP-001` | [src/app/settings/profile/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/profile/page.tsx#L1) | - |
| 20 | `NEXT-APP-001` | [src/app/submit/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/submit/page.tsx#L1) | - |
| 21 | `NEXT-APP-001` | [src/app/u/\[username\]/(comments)/answers/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/answers/page.tsx#L1) | - |
| 22 | `NEXT-APP-001` | [src/app/u/\[username\]/(comments)/comments/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/comments/page.tsx#L1) | - |
| 23 | `NEXT-APP-001` | [src/app/u/\[username\]/(posts)/downvoted/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/downvoted/page.tsx#L1) | - |
| 24 | `NEXT-APP-001` | [src/app/u/\[username\]/(posts)/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/page.tsx#L1) | - |
| 25 | `NEXT-APP-001` | [src/app/u/\[username\]/(posts)/questions/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/questions/page.tsx#L1) | - |
| 26 | `NEXT-APP-001` | [src/app/u/\[username\]/(posts)/saved/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/saved/page.tsx#L1) | - |
| 27 | `NEXT-APP-001` | [src/app/u/\[username\]/(posts)/upvoted/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/upvoted/page.tsx#L1) | - |
| 28 | `NEXT-CONFIG-001` | [next.config.js:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/next.config.js#L1) | Unresolved configuration field pageExtensions |
| 29 | `NEXT-CONFIG-002` | [next.config.js:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/next.config.js#L1) | Unresolved configuration field distDir |
| 30 | `NEXT-CONFIG-003` | [next.config.js:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/next.config.js#L1) | Unresolved configuration field basePath |
| 31 | `NEXT-EXPORT-001` | [next.config.js:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/next.config.js#L1) | Unresolved configuration combination |
| 32 | `NEXT-FETCH-001` | [src/app/(auth)/sign-in/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-in/page.tsx#L1) | - |
| 33 | `NEXT-FETCH-001` | [src/app/(auth)/sign-up/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-up/page.tsx#L1) | - |
| 34 | `NEXT-FETCH-001` | [src/app/@authModal/(.)sign-in/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%40authModal/%28.%29sign-in/page.tsx#L1) | - |
| 35 | `NEXT-FETCH-001` | [src/app/@authModal/(.)sign-up/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%40authModal/%28.%29sign-up/page.tsx#L1) | - |
| 36 | `NEXT-FETCH-001` | [src/app/answer/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/answer/page.tsx#L1) | - |
| 37 | `NEXT-FETCH-001` | [src/app/communities/create/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/create/page.tsx#L1) | - |
| 38 | `NEXT-FETCH-001` | [src/app/communities/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/page.tsx#L1) | - |
| 39 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/page.tsx#L1) | - |
| 41 | `NEXT-FETCH-001` | [src/app/popular/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/popular/page.tsx#L1) | - |
| 42 | `NEXT-FETCH-001` | [src/app/r/\[slug\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-FETCH-001` | [src/app/r/\[slug\]/post/\[postId\]/comment/\[commentId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/comment/%5BcommentId%5D/page.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-FETCH-001` | [src/app/r/\[slug\]/post/\[postId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/page.tsx#L1) | Unresolved nested view calls |
| 45 | `NEXT-FETCH-001` | [src/app/r/\[slug\]/submit/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/submit/page.tsx#L1) | - |
| 46 | `NEXT-FETCH-001` | [src/app/search/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/search/page.tsx#L1) | - |
| 47 | `NEXT-FETCH-001` | [src/app/settings/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/layout.tsx#L1) | - |
| 48 | `NEXT-FETCH-001` | [src/app/settings/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/page.tsx#L1) | - |
| 49 | `NEXT-FETCH-001` | [src/app/settings/profile/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/profile/page.tsx#L1) | - |
| 50 | `NEXT-FETCH-001` | [src/app/submit/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/submit/page.tsx#L1) | - |
| 51 | `NEXT-FETCH-001` | [src/app/u/\[username\]/(comments)/answers/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/answers/page.tsx#L1) | - |
| 52 | `NEXT-FETCH-001` | [src/app/u/\[username\]/(comments)/comments/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/comments/page.tsx#L1) | - |
| 53 | `NEXT-FETCH-001` | [src/app/u/\[username\]/(posts)/downvoted/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/downvoted/page.tsx#L1) | - |
| 54 | `NEXT-FETCH-001` | [src/app/u/\[username\]/(posts)/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/page.tsx#L1) | - |
| 55 | `NEXT-FETCH-001` | [src/app/u/\[username\]/(posts)/questions/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/questions/page.tsx#L1) | - |
| 56 | `NEXT-FETCH-001` | [src/app/u/\[username\]/(posts)/saved/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/saved/page.tsx#L1) | - |
| 57 | `NEXT-FETCH-001` | [src/app/u/\[username\]/(posts)/upvoted/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/upvoted/page.tsx#L1) | - |
| 58 | `NEXT-FETCH-001` | [src/app/u/\[username\]/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/layout.tsx#L1) | Unresolved nested view calls |
| 59 | `NEXT-GROUP-001` | [src/app/(auth)/sign-in/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-in/page.tsx#L1) | - |
| 60 | `NEXT-GROUP-001` | [src/app/(auth)/sign-up/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-up/page.tsx#L1) | - |
| 61 | `NEXT-GROUP-001` | [src/app/answer/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/answer/page.tsx#L1) | - |
| 62 | `NEXT-GROUP-001` | [src/app/communities/create/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/create/page.tsx#L1) | - |
| 63 | `NEXT-GROUP-001` | [src/app/communities/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/page.tsx#L1) | - |
| 64 | `NEXT-GROUP-001` | [src/app/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/page.tsx#L1) | - |
| 65 | `NEXT-GROUP-001` | [src/app/popular/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/popular/page.tsx#L1) | - |
| 66 | `NEXT-GROUP-001` | [src/app/search/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/search/page.tsx#L1) | - |
| 67 | `NEXT-GROUP-001` | [src/app/settings/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/page.tsx#L1) | - |
| 68 | `NEXT-GROUP-001` | [src/app/settings/profile/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/profile/page.tsx#L1) | - |
| 69 | `NEXT-GROUP-001` | [src/app/submit/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/submit/page.tsx#L1) | - |
| 70 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 71 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 72 | `NEXT-HANDLER-001` | [src/app/api/imagekit/authparameters/route.ts:18](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/imagekit/authparameters/route.ts#L18) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:8](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/trpc/%5Btrpc%5D/route.ts#L8) | Unresolved result for GET |
| 74 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:8](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/trpc/%5Btrpc%5D/route.ts#L8) | Unresolved result for POST |
| 75 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 76 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 77 | `NEXT-ISR-001` | [src/app/api/imagekit/authparameters/route.ts:18](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/imagekit/authparameters/route.ts#L18) | Unsupported invocation path |
| 78 | `NEXT-ISR-001` | [src/app/api/trpc/\[trpc\]/route.ts:15](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/trpc/%5Btrpc%5D/route.ts#L15) | - |
| 79 | `NEXT-ISR-001` | [src/app/api/trpc/\[trpc\]/route.ts:15](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/trpc/%5Btrpc%5D/route.ts#L15) | - |
| 80 | `NEXT-LAYOUT-001` | [src/app/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/layout.tsx#L1) | - |
| 81 | `NEXT-LINK-001` | [src/components/AsideBar.tsx:81](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/AsideBar.tsx#L81) | Cannot verify next/link#default href, as |
| 82 | `NEXT-LINK-001` | [src/components/AuthLink.tsx:27](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/AuthLink.tsx#L27) | Cannot verify next/link#default href, as |
| 83 | `NEXT-LINK-001` | [src/components/CreatePostButton.tsx:22](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/CreatePostButton.tsx#L22) | Cannot verify next/link#default href, as |
| 84 | `NEXT-LINK-001` | [src/components/HorizontalMenu.tsx:139](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/HorizontalMenu.tsx#L139) | Cannot verify next/link#default href, as |
| 85 | `NEXT-LINK-001` | [src/components/LinkPost.tsx:19](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/LinkPost.tsx#L19) | Cannot verify next/link#default href, as |
| 86 | `NEXT-LINK-001` | [src/components/LinkPost.tsx:76](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/LinkPost.tsx#L76) | Cannot verify next/link#default href, as |
| 87 | `NEXT-LINK-001` | [src/components/MediaPost.tsx:72](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/MediaPost.tsx#L72) | Cannot verify next/link#default href, as |
| 88 | `NEXT-LINK-001` | [src/components/MediaPost.tsx:105](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/MediaPost.tsx#L105) | Cannot verify next/link#default href, as |
| 89 | `NEXT-LINK-001` | [src/components/Post.tsx:254](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/Post.tsx#L254) | Cannot verify next/link#default href, as |
| 90 | `NEXT-LINK-001` | [src/components/Post.tsx:471](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/Post.tsx#L471) | Cannot verify next/link#default href, as |
| 91 | `NEXT-LINK-001` | [src/components/renderers/CustomImageRenderer.tsx:33](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/renderers/CustomImageRenderer.tsx#L33) | Cannot verify next/link#default href, as |
| 92 | `NEXT-LINK-001` | [src/components/renderers/CustomImageRenderer.tsx:62](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/renderers/CustomImageRenderer.tsx#L62) | Cannot verify next/link#default href, as |
| 93 | `NEXT-LOADING-001` | [src/app/u/\[username\]/(posts)/loading.tsx:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/loading.tsx#L6) | - |
| 94 | `NEXT-LOCALE-001` | [next.config.js:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/next.config.js#L1) | Unresolved configuration combination |
| 95 | `NEXT-META-001` | [src/app/(auth)/sign-in/page.tsx:7](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-in/page.tsx#L7) | - |
| 96 | `NEXT-META-001` | [src/app/(auth)/sign-up/page.tsx:7](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-up/page.tsx#L7) | - |
| 97 | `NEXT-META-001` | [src/app/@authModal/(.)sign-in/page.tsx:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%40authModal/%28.%29sign-in/page.tsx#L6) | - |
| 98 | `NEXT-META-001` | [src/app/@authModal/(.)sign-up/page.tsx:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%40authModal/%28.%29sign-up/page.tsx#L6) | - |
| 99 | `NEXT-META-001` | [src/app/answer/page.tsx:9](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/answer/page.tsx#L9) | - |
| 100 | `NEXT-META-001` | [src/app/communities/create/page.tsx:8](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/create/page.tsx#L8) | - |
| 101 | `NEXT-META-001` | [src/app/communities/page.tsx:12](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/page.tsx#L12) | - |
| 102 | `NEXT-META-001` | [src/app/layout.tsx:24](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/layout.tsx#L24) | - |
| 103 | `NEXT-META-001` | [src/app/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/page.tsx#L1) | - |
| 104 | `NEXT-META-001` | [src/app/popular/page.tsx:9](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/popular/page.tsx#L9) | - |
| 105 | `NEXT-META-001` | [src/app/r/\[slug\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/page.tsx#L1) | - |
| 106 | `NEXT-META-001` | [src/app/r/\[slug\]/post/\[postId\]/comment/\[commentId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/comment/%5BcommentId%5D/page.tsx#L1) | - |
| 107 | `NEXT-META-001` | [src/app/r/\[slug\]/post/\[postId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/page.tsx#L1) | - |
| 108 | `NEXT-META-001` | [src/app/r/\[slug\]/submit/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/submit/page.tsx#L1) | - |
| 109 | `NEXT-META-001` | [src/app/search/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/search/page.tsx#L1) | - |
| 110 | `NEXT-META-001` | [src/app/settings/layout.tsx:12](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/layout.tsx#L12) | - |
| 111 | `NEXT-META-001` | [src/app/settings/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/page.tsx#L1) | - |
| 112 | `NEXT-META-001` | [src/app/settings/profile/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/profile/page.tsx#L1) | - |
| 113 | `NEXT-META-001` | [src/app/submit/page.tsx:10](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/submit/page.tsx#L10) | - |
| 114 | `NEXT-META-001` | [src/app/u/\[username\]/(comments)/answers/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/answers/page.tsx#L1) | - |
| 115 | `NEXT-META-001` | [src/app/u/\[username\]/(comments)/comments/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/comments/page.tsx#L1) | - |
| 116 | `NEXT-META-001` | [src/app/u/\[username\]/(posts)/downvoted/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/downvoted/page.tsx#L1) | - |
| 117 | `NEXT-META-001` | [src/app/u/\[username\]/(posts)/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/page.tsx#L1) | - |
| 118 | `NEXT-META-001` | [src/app/u/\[username\]/(posts)/questions/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/questions/page.tsx#L1) | - |
| 119 | `NEXT-META-001` | [src/app/u/\[username\]/(posts)/saved/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/saved/page.tsx#L1) | - |
| 120 | `NEXT-META-001` | [src/app/u/\[username\]/(posts)/upvoted/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/upvoted/page.tsx#L1) | - |
| 121 | `NEXT-META-001` | [src/app/u/\[username\]/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/layout.tsx#L1) | - |
| 122 | `NEXT-PROXY-001` | [src/proxy.ts:4](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/proxy.ts#L4) | - |
| 123 | `NEXT-PROXY-002` | [src/proxy.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/proxy.ts#L1) | - |
| 124 | `NEXT-RSC-001` | [src/app/(auth)/sign-in/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-in/page.tsx#L1) | - |
| 125 | `NEXT-RSC-001` | [src/app/(auth)/sign-up/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-up/page.tsx#L1) | - |
| 126 | `NEXT-RSC-001` | [src/app/@authModal/(.)sign-in/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%40authModal/%28.%29sign-in/page.tsx#L1) | - |
| 127 | `NEXT-RSC-001` | [src/app/@authModal/(.)sign-up/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%40authModal/%28.%29sign-up/page.tsx#L1) | - |
| 128 | `NEXT-RSC-001` | [src/app/answer/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/answer/page.tsx#L1) | - |
| 129 | `NEXT-RSC-001` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | - |
| 130 | `NEXT-RSC-001` | [src/app/api/imagekit/authparameters/route.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/imagekit/authparameters/route.ts#L1) | - |
| 131 | `NEXT-RSC-001` | [src/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/trpc/%5Btrpc%5D/route.ts#L1) | - |
| 132 | `NEXT-RSC-001` | [src/app/communities/create/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/create/page.tsx#L1) | - |
| 133 | `NEXT-RSC-001` | [src/app/communities/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/page.tsx#L1) | - |
| 134 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 135 | `NEXT-RSC-001` | [src/app/not-found.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/not-found.tsx#L1) | - |
| 136 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/page.tsx#L1) | - |
| 137 | `NEXT-RSC-001` | [src/app/popular/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/popular/page.tsx#L1) | - |
| 138 | `NEXT-RSC-001` | [src/app/r/\[slug\]/not-found.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/not-found.tsx#L1) | - |
| 139 | `NEXT-RSC-001` | [src/app/r/\[slug\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 140 | `NEXT-RSC-001` | [src/app/r/\[slug\]/post/\[postId\]/comment/\[commentId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/comment/%5BcommentId%5D/page.tsx#L1) | Unresolved nested view calls |
| 141 | `NEXT-RSC-001` | [src/app/r/\[slug\]/post/\[postId\]/not-found.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/not-found.tsx#L1) | - |
| 142 | `NEXT-RSC-001` | [src/app/r/\[slug\]/post/\[postId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/page.tsx#L1) | Unresolved nested view calls |
| 143 | `NEXT-RSC-001` | [src/app/r/\[slug\]/submit/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/submit/page.tsx#L1) | - |
| 144 | `NEXT-RSC-001` | [src/app/robots.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/robots.ts#L1) | - |
| 145 | `NEXT-RSC-001` | [src/app/search/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/search/page.tsx#L1) | - |
| 146 | `NEXT-RSC-001` | [src/app/settings/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/layout.tsx#L1) | - |
| 147 | `NEXT-RSC-001` | [src/app/settings/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/page.tsx#L1) | - |
| 148 | `NEXT-RSC-001` | [src/app/settings/profile/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/profile/page.tsx#L1) | - |
| 149 | `NEXT-RSC-001` | [src/app/sitemap.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/sitemap.ts#L1) | - |
| 150 | `NEXT-RSC-001` | [src/app/submit/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/submit/page.tsx#L1) | - |
| 151 | `NEXT-RSC-001` | [src/app/u/\[username\]/(comments)/answers/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/answers/page.tsx#L1) | - |
| 152 | `NEXT-RSC-001` | [src/app/u/\[username\]/(comments)/comments/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/comments/page.tsx#L1) | - |
| 153 | `NEXT-RSC-001` | [src/app/u/\[username\]/(comments)/loading.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/loading.tsx#L1) | - |
| 154 | `NEXT-RSC-001` | [src/app/u/\[username\]/(posts)/downvoted/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/downvoted/page.tsx#L1) | - |
| 155 | `NEXT-RSC-001` | [src/app/u/\[username\]/(posts)/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/page.tsx#L1) | - |
| 156 | `NEXT-RSC-001` | [src/app/u/\[username\]/(posts)/questions/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/questions/page.tsx#L1) | - |
| 157 | `NEXT-RSC-001` | [src/app/u/\[username\]/(posts)/saved/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/saved/page.tsx#L1) | - |
| 158 | `NEXT-RSC-001` | [src/app/u/\[username\]/(posts)/upvoted/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/upvoted/page.tsx#L1) | - |
| 159 | `NEXT-RSC-001` | [src/app/u/\[username\]/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/layout.tsx#L1) | Unresolved nested view calls |
| 160 | `NEXT-RSC-001` | [src/app/u/\[username\]/not-found.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/not-found.tsx#L1) | - |
| 161 | `NEXT-RSC-001` | [src/components/AskditAuthorCard.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/AskditAuthorCard.tsx#L1) | - |
| 162 | `NEXT-RSC-001` | [src/components/CommunityAvatar.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/CommunityAvatar.tsx#L1) | - |
| 163 | `NEXT-RSC-001` | [src/components/CommunityInfoCard.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/CommunityInfoCard.tsx#L1) | - |
| 164 | `NEXT-RSC-001` | [src/components/CommunityModeratorsCard.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/CommunityModeratorsCard.tsx#L1) | - |
| 165 | `NEXT-RSC-001` | [src/components/CreatePostInput.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/CreatePostInput.tsx#L1) | - |
| 166 | `NEXT-RSC-001` | [src/components/FeedFilterOptions.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/FeedFilterOptions.tsx#L1) | - |
| 167 | `NEXT-RSC-001` | [src/components/Icons.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/Icons.tsx#L1) | - |
| 168 | `NEXT-RSC-001` | [src/components/NoContent.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/NoContent.tsx#L1) | - |
| 169 | `NEXT-RSC-001` | [src/components/PostSkeleton.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/PostSkeleton.tsx#L1) | - |
| 170 | `NEXT-RSC-001` | [src/components/SignIn.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/SignIn.tsx#L1) | - |
| 171 | `NEXT-RSC-001` | [src/components/SignUp.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/SignUp.tsx#L1) | - |
| 172 | `NEXT-RSC-001` | [src/components/SiteHeader.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/SiteHeader.tsx#L1) | - |
| 173 | `NEXT-RSC-001` | [src/components/UserAvatar.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/UserAvatar.tsx#L1) | - |
| 174 | `NEXT-RSC-001` | [src/components/answer/AnswerFeed.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/answer/AnswerFeed.tsx#L1) | - |
| 175 | `NEXT-RSC-001` | [src/components/homepage/AuthenticatedFeed.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/homepage/AuthenticatedFeed.tsx#L1) | - |
| 176 | `NEXT-RSC-001` | [src/components/homepage/GeneralFeed.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/homepage/GeneralFeed.tsx#L1) | - |
| 177 | `NEXT-RSC-001` | [src/components/homepage/GeneralSideMenuCard.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/homepage/GeneralSideMenuCard.tsx#L1) | - |
| 178 | `NEXT-RSC-001` | [src/components/layout/BackgroundShade.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/layout/BackgroundShade.tsx#L1) | - |
| 179 | `NEXT-RSC-001` | [src/components/layout/FeedWrapper.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/layout/FeedWrapper.tsx#L1) | - |
| 180 | `NEXT-RSC-001` | [src/components/layout/MainContentWrapper.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/layout/MainContentWrapper.tsx#L1) | - |
| 181 | `NEXT-RSC-001` | [src/components/layout/SideMenuWrapper.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/layout/SideMenuWrapper.tsx#L1) | - |
| 182 | `NEXT-RSC-001` | [src/components/popular/PopularFeed.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/popular/PopularFeed.tsx#L1) | - |
| 183 | `NEXT-RSC-001` | [src/components/search/SearchFeed.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/search/SearchFeed.tsx#L1) | - |
| 184 | `NEXT-RSC-001` | [src/components/search/SearchFeedFallback.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/search/SearchFeedFallback.tsx#L1) | - |
| 185 | `NEXT-RSC-001` | [src/components/search/SearchSideMenu.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/search/SearchSideMenu.tsx#L1) | - |
| 186 | `NEXT-RSC-001` | [src/components/settings/Settings.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/settings/Settings.tsx#L1) | - |
| 187 | `NEXT-RSC-001` | [src/components/ui/Button.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/ui/Button.tsx#L1) | - |
| 188 | `NEXT-RSC-001` | [src/components/user/UserInfoCard.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/user/UserInfoCard.tsx#L1) | - |
| 189 | `NEXT-RSC-001` | [src/components/user/UserModeratorCard.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/user/UserModeratorCard.tsx#L1) | - |
| 190 | `NEXT-RSC-001` | [src/config/site.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/config/site.ts#L1) | - |
| 191 | `NEXT-RSC-001` | [src/env.mjs:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/env.mjs#L1) | - |
| 192 | `NEXT-RSC-001` | [src/lib/auth.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/auth.ts#L1) | - |
| 193 | `NEXT-RSC-001` | [src/lib/config.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/config.ts#L1) | - |
| 194 | `NEXT-RSC-001` | [src/lib/db.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/db.ts#L1) | - |
| 195 | `NEXT-RSC-001` | [src/lib/imagekit/imagesDeleter.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/imagekit/imagesDeleter.ts#L1) | - |
| 196 | `NEXT-RSC-001` | [src/lib/prismaQueries.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/prismaQueries.ts#L1) | - |
| 197 | `NEXT-RSC-001` | [src/lib/redis.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/redis.ts#L1) | - |
| 198 | `NEXT-RSC-001` | [src/lib/utils.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/utils.ts#L1) | - |
| 199 | `NEXT-RSC-001` | [src/lib/validators/comment.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/validators/comment.ts#L1) | - |
| 200 | `NEXT-RSC-001` | [src/lib/validators/community.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/validators/community.ts#L1) | - |
| 201 | `NEXT-RSC-001` | [src/lib/validators/post.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/validators/post.ts#L1) | - |
| 202 | `NEXT-RSC-001` | [src/lib/validators/search.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/validators/search.ts#L1) | - |
| 203 | `NEXT-RSC-001` | [src/lib/validators/settings.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/lib/validators/settings.ts#L1) | - |
| 204 | `NEXT-RSC-001` | [src/proxy.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/proxy.ts#L1) | - |
| 205 | `NEXT-RSC-001` | [src/server/context.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/context.ts#L1) | - |
| 206 | `NEXT-RSC-001` | [src/server/index.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/index.ts#L1) | - |
| 207 | `NEXT-RSC-001` | [src/server/middleware/rate-limit.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/middleware/rate-limit.ts#L1) | - |
| 208 | `NEXT-RSC-001` | [src/server/routers/bookmark.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/routers/bookmark.ts#L1) | - |
| 209 | `NEXT-RSC-001` | [src/server/routers/comment.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/routers/comment.ts#L1) | - |
| 210 | `NEXT-RSC-001` | [src/server/routers/community.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/routers/community.ts#L1) | - |
| 211 | `NEXT-RSC-001` | [src/server/routers/notification.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/routers/notification.ts#L1) | - |
| 212 | `NEXT-RSC-001` | [src/server/routers/post.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/routers/post.ts#L1) | - |
| 213 | `NEXT-RSC-001` | [src/server/routers/search.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/routers/search.ts#L1) | - |
| 214 | `NEXT-RSC-001` | [src/server/routers/settings.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/routers/settings.ts#L1) | - |
| 215 | `NEXT-RSC-001` | [src/server/trpc.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/server/trpc.ts#L1) | - |
| 216 | `NEXT-RUNTIME-002` | [src/app/(auth)/sign-in/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-in/page.tsx#L1) | Unresolved file contract |
| 217 | `NEXT-RUNTIME-002` | [src/app/(auth)/sign-up/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%28auth%29/sign-up/page.tsx#L1) | Unresolved file contract |
| 218 | `NEXT-RUNTIME-002` | [src/app/@authModal/(.)sign-in/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%40authModal/%28.%29sign-in/page.tsx#L1) | Unresolved file contract |
| 219 | `NEXT-RUNTIME-002` | [src/app/@authModal/(.)sign-up/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/%40authModal/%28.%29sign-up/page.tsx#L1) | Unresolved file contract |
| 220 | `NEXT-RUNTIME-002` | [src/app/answer/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/answer/page.tsx#L1) | Unresolved file contract |
| 221 | `NEXT-RUNTIME-002` | [src/app/api/auth/\[...nextauth\]/route.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L1) | Unresolved file contract |
| 222 | `NEXT-RUNTIME-002` | [src/app/api/imagekit/authparameters/route.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/imagekit/authparameters/route.ts#L1) | Unresolved file contract |
| 223 | `NEXT-RUNTIME-002` | [src/app/api/trpc/\[trpc\]/route.ts:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/trpc/%5Btrpc%5D/route.ts#L1) | Unresolved file contract |
| 224 | `NEXT-RUNTIME-002` | [src/app/communities/create/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/create/page.tsx#L1) | Unresolved file contract |
| 225 | `NEXT-RUNTIME-002` | [src/app/communities/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/communities/page.tsx#L1) | Unresolved file contract |
| 226 | `NEXT-RUNTIME-002` | [src/app/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/layout.tsx#L1) | Unresolved file contract |
| 227 | `NEXT-RUNTIME-002` | [src/app/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/page.tsx#L1) | Unresolved file contract |
| 228 | `NEXT-RUNTIME-002` | [src/app/popular/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/popular/page.tsx#L1) | Unresolved file contract |
| 229 | `NEXT-RUNTIME-002` | [src/app/r/\[slug\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/page.tsx#L1) | Unresolved file contract |
| 230 | `NEXT-RUNTIME-002` | [src/app/r/\[slug\]/post/\[postId\]/comment/\[commentId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/comment/%5BcommentId%5D/page.tsx#L1) | Unresolved file contract |
| 231 | `NEXT-RUNTIME-002` | [src/app/r/\[slug\]/post/\[postId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/page.tsx#L1) | Unresolved file contract |
| 232 | `NEXT-RUNTIME-002` | [src/app/r/\[slug\]/submit/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/submit/page.tsx#L1) | Unresolved file contract |
| 233 | `NEXT-RUNTIME-002` | [src/app/search/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/search/page.tsx#L1) | Unresolved file contract |
| 234 | `NEXT-RUNTIME-002` | [src/app/settings/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/layout.tsx#L1) | Unresolved file contract |
| 235 | `NEXT-RUNTIME-002` | [src/app/settings/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/page.tsx#L1) | Unresolved file contract |
| 236 | `NEXT-RUNTIME-002` | [src/app/settings/profile/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/settings/profile/page.tsx#L1) | Unresolved file contract |
| 237 | `NEXT-RUNTIME-002` | [src/app/submit/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/submit/page.tsx#L1) | Unresolved file contract |
| 238 | `NEXT-RUNTIME-002` | [src/app/u/\[username\]/(comments)/answers/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/answers/page.tsx#L1) | Unresolved file contract |
| 239 | `NEXT-RUNTIME-002` | [src/app/u/\[username\]/(comments)/comments/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28comments%29/comments/page.tsx#L1) | Unresolved file contract |
| 240 | `NEXT-RUNTIME-002` | [src/app/u/\[username\]/(posts)/downvoted/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/downvoted/page.tsx#L1) | Unresolved file contract |
| 241 | `NEXT-RUNTIME-002` | [src/app/u/\[username\]/(posts)/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/page.tsx#L1) | Unresolved file contract |
| 242 | `NEXT-RUNTIME-002` | [src/app/u/\[username\]/(posts)/questions/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/questions/page.tsx#L1) | Unresolved file contract |
| 243 | `NEXT-RUNTIME-002` | [src/app/u/\[username\]/(posts)/saved/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/saved/page.tsx#L1) | Unresolved file contract |
| 244 | `NEXT-RUNTIME-002` | [src/app/u/\[username\]/(posts)/upvoted/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/%28posts%29/upvoted/page.tsx#L1) | Unresolved file contract |
| 245 | `NEXT-RUNTIME-002` | [src/app/u/\[username\]/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/layout.tsx#L1) | Unresolved file contract |
| 246 | `NEXT-TARGET-001` | [next.config.js:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/next.config.js#L1) | Unresolved configuration field target |
| 247 | `NEXT-WORKSPACE-001` | [next.config.js:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/next.config.js#L1) | Unresolved configuration field transpilePackages |
| 248 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 249 | `NEXTAUTH-003` | [src/proxy.ts:5](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/proxy.ts#L5) | Cannot verify next-auth/jwt#getToken req |
| 250 | `REACT-002` | [src/components/share/WebShare.tsx:100](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/share/WebShare.tsx#L100) | Unresolved argument of react#cloneElement |
| 251 | `RHF-001` | [src/components/ui/Form.tsx:37](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/ui/Form.tsx#L37) | Cannot verify react-hook-form#Controller render |
| 252 | `RHF-010` | [src/components/ui/Form.tsx:37](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/ui/Form.tsx#L37) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 55 | 247 | 904 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 210 |
| `react` | 19.2.4 | 0 | 174 | 1 | 0 |
| `@trpc/server` | 10.45.4 | 0 | 0 | 0 | 87 |
| `react-hook-form` | 7.71.2 | 0 | 50 | 2 | 0 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 7 |
| `ioredis` | 5.10.0 | 0 | 0 | 0 | 6 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 6 |
| `next-auth` | 4.24.13 | 0 | 2 | 2 | 0 |
| `@tanstack/react-query` | 4.43.0 | 0 | 0 | 0 | 3 |
| `axios` | 1.13.6 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **281** | **252** | **1,223** |

<details>
<summary>Results by rule (75 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`IOREDIS-009`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/Redis.ts#L1486-L1490) | 0 | 0 | 0 | 1 |
| [`IOREDIS-010`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-011`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/connectors/SentinelConnector/index.ts#L92-L97) | 0 | 0 | 0 | 1 |
| [`IOREDIS-016`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L403-L406) | 0 | 0 | 0 | 1 |
| [`IOREDIS-017`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/redis/event_handler.ts#L424-L437) | 0 | 0 | 0 | 1 |
| [`IOREDIS-019`](https://github.com/redis/ioredis/blob/e41374b52a2c86973ec4ce1c2e81672392eb815e/lib/himport/HimportCoordinator.ts#L90-L98) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 402 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 27 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 402 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 54 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 27 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 11 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 13 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 54 | 12 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 1 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 27 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 92 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 30 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 26 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 78 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 26 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 53 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 10 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 10 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 10 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 10 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 10 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 0 | 0 | 1 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 0 | 0 | 1 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 0 | 0 | 1 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 0 | 1 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 0 | 0 | 28 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 0 | 0 | 28 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 0 | 0 | 28 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 49 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 6 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 155 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 0 | 0 | 3 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.22.0 (rules cover 7.x), `@tanstack/react-query` 4.43.0 (rules cover 5.x), `@trpc/server` 10.45.4 (rules cover 11.x), `ioredis` 5.10.0 (rules cover 6.x), `tailwindcss` 3.4.19 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `axios`, `date-fns`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 77 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@editorjs/code`, `@editorjs/editorjs`, `@editorjs/embed`, `@editorjs/header`, `@editorjs/image`, `@editorjs/inline-code`, `@editorjs/link`, `@editorjs/list`, `@editorjs/paragraph`, `@editorjs/quote`, `@editorjs/table`, `@formkit/auto-animate`, `@hookform/resolvers`, `@mantine/hooks`, `@next-auth/prisma-adapter`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-tooltip`, `@sotaproject/strikethrough`, `@t3-oss/env-nextjs`, `@tailwindcss/typography`, `@trpc/client`, `@trpc/react-query`, `@types/nanoid-dictionary`, `@types/node`, `@types/react`, `@types/react-dom`, `@uiball/loaders`, `autoprefixer`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv-cli`, `editorjs-drag-drop`, `editorjs-react-renderer`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `framer-motion`, `imagekit`, `imagekit-javascript`, `lodash.debounce`, `lucide-react`, `nanoid`, `nanoid-dictionary`, `next-themes`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `rate-limiter-flexible`, `react-dropzone`, `react-icons`, `react-loading-skeleton`, `react-textarea-autosize`, `shadcn-ui`, `sharp`, `sonner`, `superjson`, `tailwind-gradient-mask-image`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `url-metadata`, `vaul`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chiragverma11/askdit.git
cd askdit
git checkout c92396223a5cc0e1996aa9ff6fe519ecd0846fa1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
