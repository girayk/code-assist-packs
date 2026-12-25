# Mrbaeksang/developer-community

The scan reported no problems. 171 of the 2,686 checks stayed open.

| | |
|---|---|
| Project | [Mrbaeksang/developer-community](https://github.com/Mrbaeksang/developer-community) |
| Commit | [`58eee90`](https://github.com/Mrbaeksang/developer-community/tree/58eee90e7108db92c6c6fdcb6889e77db366ad73) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 237 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,686 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 899 | The code follows the rule |
| Open | 171 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,616 | The rule does not concern this place or the installed version |
| **Total** | **2,686** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Mrbaeksang__developer-community.csv](Mrbaeksang__developer-community.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 121 | Another function builds it. |
| A value cannot be read with certainty | 42 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| **Total** | **171** | |

<details>
<summary>All 171 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-009` | [src/lib/utils/format.ts:8](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/lib/utils/format.ts#L8) | A condition decides whether date-fns#parseISO runs |
| 2 | `DATEFNS-009` | [src/lib/utils/format.ts:16](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/lib/utils/format.ts#L16) | A condition decides whether date-fns#parseISO runs |
| 3 | `DATEFNS-009` | [src/lib/utils/format.ts:24](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/lib/utils/format.ts#L24) | A condition decides whether date-fns#parseISO runs |
| 4 | `DATEFNS-015` | [src/app/communities/\[id\]/posts/\[postId\]/page.tsx:228](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/communities/%5Bid%5D/posts/%5BpostId%5D/page.tsx#L228) | Unresolved argument of date-fns#formatDistanceToNow |
| 5 | `DATEFNS-015` | [src/app/communities/\[id\]/posts/\[postId\]/page.tsx:315](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/communities/%5Bid%5D/posts/%5BpostId%5D/page.tsx#L315) | Unresolved argument of date-fns#formatDistanceToNow |
| 6 | `DATEFNS-015` | [src/app/free-board/\[id\]/FreePostDetail.tsx:189](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/free-board/%5Bid%5D/FreePostDetail.tsx#L189) | A condition decides whether date-fns#formatDistanceToNow runs |
| 7 | `DATEFNS-015` | [src/app/free-board/\[id\]/FreePostDetail.tsx:336](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/free-board/%5Bid%5D/FreePostDetail.tsx#L336) | A condition decides whether date-fns#formatDistanceToNow runs |
| 8 | `DATEFNS-015` | [src/components/community/CommunityPostList.tsx:90](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/community/CommunityPostList.tsx#L90) | Unresolved argument of date-fns#formatDistanceToNow |
| 9 | `DATEFNS-015` | [src/components/free-board/FreePostCard.tsx:49](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/free-board/FreePostCard.tsx#L49) | A condition decides whether date-fns#formatDistanceToNow runs |
| 10 | `NEXT-FETCH-001` | [src/app/posts/category/\[category\]/page.tsx:1](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/posts/category/%5Bcategory%5D/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-HANDLER-001` | [src/app/api/admin/activities/route.ts:6](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/activities/route.ts#L6) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [src/app/api/admin/board-types/\[boardType\]/test-data/route.ts:196](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/board-types/%5BboardType%5D/test-data/route.ts#L196) | Unresolved result flow for POST |
| 13 | `NEXT-HANDLER-001` | [src/app/api/admin/board-types/\[boardType\]/test-data/route.ts:330](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/board-types/%5BboardType%5D/test-data/route.ts#L330) | Unresolved result flow for DELETE |
| 14 | `NEXT-HANDLER-001` | [src/app/api/admin/board-types/route.ts:7](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/board-types/route.ts#L7) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [src/app/api/admin/categories/\[id\]/route.ts:6](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/categories/%5Bid%5D/route.ts#L6) | Unresolved result flow for PUT |
| 16 | `NEXT-HANDLER-001` | [src/app/api/admin/categories/\[id\]/route.ts:109](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/categories/%5Bid%5D/route.ts#L109) | Unresolved result flow for DELETE |
| 17 | `NEXT-HANDLER-001` | [src/app/api/admin/categories/board/\[boardId\]/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/categories/board/%5BboardId%5D/route.ts#L9) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [src/app/api/admin/categories/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/categories/route.ts#L9) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [src/app/api/admin/categories/route.ts:50](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/categories/route.ts#L50) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [src/app/api/admin/database-status/route.ts:23](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/database-status/route.ts#L23) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [src/app/api/admin/posts/\[id\]/approve/route.ts:6](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/posts/%5Bid%5D/approve/route.ts#L6) | Unresolved result flow for POST |
| 22 | `NEXT-HANDLER-001` | [src/app/api/admin/posts/\[id\]/reject/route.ts:6](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/posts/%5Bid%5D/reject/route.ts#L6) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [src/app/api/admin/posts/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/posts/route.ts#L10) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [src/app/api/admin/posts/stats/route.ts:6](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/posts/stats/route.ts#L6) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [src/app/api/admin/stats/route.ts:23](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/stats/route.ts#L23) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [src/app/api/admin/table-data/\[table\]/route.ts:14](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/table-data/%5Btable%5D/route.ts#L14) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [src/app/api/admin/tags/route.ts:7](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/tags/route.ts#L7) | Unresolved result flow for POST |
| 28 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/admin/route.ts:8](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/admin/route.ts#L8) | Unresolved result flow for POST |
| 29 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/admin/route.ts:197](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/admin/route.ts#L197) | Unresolved result flow for DELETE |
| 30 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/auth/route.ts:8](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/auth/route.ts#L8) | Unresolved result flow for POST |
| 31 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/auth/route.ts:105](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/auth/route.ts#L105) | Unresolved result flow for DELETE |
| 32 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/categories/route.ts:8](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/categories/route.ts#L8) | Unresolved result flow for POST |
| 33 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/categories/route.ts:143](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/categories/route.ts#L143) | Unresolved result flow for DELETE |
| 34 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/communities/route.ts:8](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/communities/route.ts#L8) | Unresolved result flow for POST |
| 35 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/communities/route.ts:154](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/communities/route.ts#L154) | Unresolved result flow for DELETE |
| 36 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/free-posts/route.ts:25](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/free-posts/route.ts#L25) | Unresolved result flow for POST |
| 37 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/free-posts/route.ts:167](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/free-posts/route.ts#L167) | Unresolved result flow for DELETE |
| 38 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/posts/route.ts:8](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/posts/route.ts#L8) | Unresolved result flow for POST |
| 39 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/posts/route.ts:201](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/posts/route.ts#L201) | Unresolved result flow for DELETE |
| 40 | `NEXT-HANDLER-001` | [src/app/api/admin/test-data/route.ts:8](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/admin/test-data/route.ts#L8) | Unresolved result flow for DELETE |
| 41 | `NEXT-HANDLER-001` | [src/app/api/auth/logout/route.ts:6](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/auth/logout/route.ts#L6) | Unresolved result flow for POST |
| 42 | `NEXT-HANDLER-001` | [src/app/api/auth/me/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/auth/me/route.ts#L10) | Unresolved result flow for GET |
| 43 | `NEXT-HANDLER-001` | [src/app/api/auth/refresh/route.ts:5](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/auth/refresh/route.ts#L5) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [src/app/api/board-types/route.ts:5](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/board-types/route.ts#L5) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [src/app/api/categories/\[boardTypeId\]/route.ts:6](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/categories/%5BboardTypeId%5D/route.ts#L6) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/categories/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/categories/route.ts#L10) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [src/app/api/categories/route.ts:76](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/categories/route.ts#L76) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [src/app/api/comments/\[id\]/route.ts:14](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/comments/%5Bid%5D/route.ts#L14) | Unresolved result flow for PUT |
| 49 | `NEXT-HANDLER-001` | [src/app/api/comments/\[id\]/route.ts:179](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/comments/%5Bid%5D/route.ts#L179) | Unresolved result flow for DELETE |
| 50 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/files/\[fileId\]/download/route.ts:50](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/files/%5BfileId%5D/download/route.ts#L50) | Unresolved result flow for GET |
| 51 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/files/route.ts:7](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/files/route.ts#L7) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/files/route.ts:120](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/files/route.ts#L120) | Unresolved result flow for POST |
| 53 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/join/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/join/route.ts#L9) | Unresolved result flow for POST |
| 54 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/leave/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/leave/route.ts#L9) | Unresolved result flow for POST |
| 55 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/memos/\[memoId\]/route.ts:6](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/memos/%5BmemoId%5D/route.ts#L6) | Unresolved result flow for GET |
| 56 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/memos/\[memoId\]/route.ts:101](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/memos/%5BmemoId%5D/route.ts#L101) | Unresolved result flow for PUT |
| 57 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/memos/\[memoId\]/route.ts:217](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/memos/%5BmemoId%5D/route.ts#L217) | Unresolved result flow for DELETE |
| 58 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/memos/route.ts:7](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/memos/route.ts#L7) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/memos/route.ts:118](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/memos/route.ts#L118) | Unresolved result flow for POST |
| 60 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/messages/route.ts:7](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/messages/route.ts#L7) | Unresolved result flow for GET |
| 61 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/messages/route.ts:113](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/messages/route.ts#L113) | Unresolved result flow for POST |
| 62 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/posts/\[postId\]/comments/route.ts:5](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/posts/%5BpostId%5D/comments/route.ts#L5) | Unresolved result flow for POST |
| 63 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/posts/\[postId\]/route.ts:5](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/posts/%5BpostId%5D/route.ts#L5) | Unresolved result flow for GET |
| 64 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/posts/\[postId\]/route.ts:84](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/posts/%5BpostId%5D/route.ts#L84) | Unresolved result flow for PATCH |
| 65 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/posts/\[postId\]/route.ts:155](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/posts/%5BpostId%5D/route.ts#L155) | Unresolved result flow for DELETE |
| 66 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/posts/route.ts:5](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/posts/route.ts#L5) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/posts/route.ts:83](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/posts/route.ts#L83) | Unresolved result flow for POST |
| 68 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/route.ts:6](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/route.ts#L6) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/route.ts:173](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/route.ts#L173) | Unresolved result flow for PUT |
| 70 | `NEXT-HANDLER-001` | [src/app/api/communities/\[id\]/stats/route.ts:7](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/%5Bid%5D/stats/route.ts#L7) | Unresolved result flow for GET |
| 71 | `NEXT-HANDLER-001` | [src/app/api/communities/recommended/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/recommended/route.ts#L9) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [src/app/api/communities/route.ts:13](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/route.ts#L13) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [src/app/api/communities/route.ts:128](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/route.ts#L128) | Unresolved result flow for POST |
| 74 | `NEXT-HANDLER-001` | [src/app/api/communities/search/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/communities/search/route.ts#L9) | Unresolved result flow for GET |
| 75 | `NEXT-HANDLER-001` | [src/app/api/contact/route.ts:13](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/contact/route.ts#L13) | Unresolved result flow for POST |
| 76 | `NEXT-HANDLER-001` | [src/app/api/free-posts/\[id\]/bookmark/route.ts:23](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/%5Bid%5D/bookmark/route.ts#L23) | Unresolved result flow for GET |
| 77 | `NEXT-HANDLER-001` | [src/app/api/free-posts/\[id\]/bookmark/route.ts:71](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/%5Bid%5D/bookmark/route.ts#L71) | Unresolved result flow for POST |
| 78 | `NEXT-HANDLER-001` | [src/app/api/free-posts/\[id\]/comments/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/%5Bid%5D/comments/route.ts#L10) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [src/app/api/free-posts/\[id\]/comments/route.ts:122](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/%5Bid%5D/comments/route.ts#L122) | Unresolved result flow for POST |
| 80 | `NEXT-HANDLER-001` | [src/app/api/free-posts/\[id\]/like/route.ts:11](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/%5Bid%5D/like/route.ts#L11) | Unresolved result flow for POST |
| 81 | `NEXT-HANDLER-001` | [src/app/api/free-posts/\[id\]/like/route.ts:123](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/%5Bid%5D/like/route.ts#L123) | Unresolved result flow for DELETE |
| 82 | `NEXT-HANDLER-001` | [src/app/api/free-posts/\[id\]/like/status/route.ts:23](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/%5Bid%5D/like/status/route.ts#L23) | Unresolved result flow for GET |
| 83 | `NEXT-HANDLER-001` | [src/app/api/free-posts/\[id\]/route.ts:21](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/%5Bid%5D/route.ts#L21) | Unresolved result flow for GET |
| 84 | `NEXT-HANDLER-001` | [src/app/api/free-posts/\[id\]/route.ts:194](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/%5Bid%5D/route.ts#L194) | Unresolved result flow for PUT |
| 85 | `NEXT-HANDLER-001` | [src/app/api/free-posts/\[id\]/route.ts:316](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/%5Bid%5D/route.ts#L316) | Unresolved result flow for DELETE |
| 86 | `NEXT-HANDLER-001` | [src/app/api/free-posts/bookmarks/route.ts:24](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/bookmarks/route.ts#L24) | Unresolved result flow for GET |
| 87 | `NEXT-HANDLER-001` | [src/app/api/free-posts/route.ts:28](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/route.ts#L28) | Unresolved result flow for GET |
| 88 | `NEXT-HANDLER-001` | [src/app/api/free-posts/route.ts:257](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/route.ts#L257) | Unresolved result flow for POST |
| 89 | `NEXT-HANDLER-001` | [src/app/api/free-posts/search/route.ts:16](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/free-posts/search/route.ts#L16) | Unresolved result flow for GET |
| 90 | `NEXT-HANDLER-001` | [src/app/api/messages/\[id\]/read/route.ts:7](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/messages/%5Bid%5D/read/route.ts#L7) | Unresolved result flow for PUT |
| 91 | `NEXT-HANDLER-001` | [src/app/api/messages/\[id\]/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/messages/%5Bid%5D/route.ts#L9) | Unresolved result flow for GET |
| 92 | `NEXT-HANDLER-001` | [src/app/api/messages/\[id\]/route.ts:102](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/messages/%5Bid%5D/route.ts#L102) | Unresolved result flow for PATCH |
| 93 | `NEXT-HANDLER-001` | [src/app/api/messages/\[id\]/route.ts:209](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/messages/%5Bid%5D/route.ts#L209) | Unresolved result flow for DELETE |
| 94 | `NEXT-HANDLER-001` | [src/app/api/messages/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/messages/route.ts#L10) | Unresolved result flow for GET |
| 95 | `NEXT-HANDLER-001` | [src/app/api/messages/route.ts:142](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/messages/route.ts#L142) | Unresolved result flow for POST |
| 96 | `NEXT-HANDLER-001` | [src/app/api/notifications/\[id\]/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/notifications/%5Bid%5D/route.ts#L9) | Unresolved result flow for PATCH |
| 97 | `NEXT-HANDLER-001` | [src/app/api/notifications/\[id\]/route.ts:95](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/notifications/%5Bid%5D/route.ts#L95) | Unresolved result flow for DELETE |
| 98 | `NEXT-HANDLER-001` | [src/app/api/notifications/mark-all-read/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/notifications/mark-all-read/route.ts#L9) | Unresolved result flow for POST |
| 99 | `NEXT-HANDLER-001` | [src/app/api/notifications/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/notifications/route.ts#L10) | Unresolved result flow for GET |
| 100 | `NEXT-HANDLER-001` | [src/app/api/notifications/unread-count/route.ts:7](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/notifications/unread-count/route.ts#L7) | Unresolved result flow for GET |
| 101 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/bookmark/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/bookmark/route.ts#L9) | Unresolved result flow for POST |
| 102 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/bookmark/route.ts:124](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/bookmark/route.ts#L124) | Unresolved result flow for GET |
| 103 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/comments/\[commentId\]/like/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/comments/%5BcommentId%5D/like/route.ts#L10) | Unresolved result flow for POST |
| 104 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/comments/\[commentId\]/like/route.ts:129](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/comments/%5BcommentId%5D/like/route.ts#L129) | Unresolved result flow for DELETE |
| 105 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/comments/\[commentId\]/reply/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/comments/%5BcommentId%5D/reply/route.ts#L10) | Unresolved result flow for POST |
| 106 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/comments/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/comments/route.ts#L10) | Unresolved result flow for GET |
| 107 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/comments/route.ts:163](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/comments/route.ts#L163) | Unresolved result flow for POST |
| 108 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/like/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/like/route.ts#L10) | Unresolved result flow for POST |
| 109 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/like/route.ts:165](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/like/route.ts#L165) | Unresolved result flow for DELETE |
| 110 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/like/status/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/like/status/route.ts#L9) | Unresolved result flow for GET |
| 111 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/route.ts:11](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/route.ts#L11) | Unresolved result flow for GET |
| 112 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/route.ts:174](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/route.ts#L174) | Unresolved result flow for PUT |
| 113 | `NEXT-HANDLER-001` | [src/app/api/posts/\[id\]/route.ts:353](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/%5Bid%5D/route.ts#L353) | Unresolved result flow for DELETE |
| 114 | `NEXT-HANDLER-001` | [src/app/api/posts/bookmarks/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/bookmarks/route.ts#L10) | Unresolved result flow for GET |
| 115 | `NEXT-HANDLER-001` | [src/app/api/posts/route.ts:31](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/route.ts#L31) | Unresolved result flow for GET |
| 116 | `NEXT-HANDLER-001` | [src/app/api/posts/route.ts:196](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/route.ts#L196) | Unresolved result flow for POST |
| 117 | `NEXT-HANDLER-001` | [src/app/api/posts/search/route.ts:5](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/search/route.ts#L5) | Unresolved result flow for GET |
| 118 | `NEXT-HANDLER-001` | [src/app/api/posts/trending/route.ts:5](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/posts/trending/route.ts#L5) | Unresolved result flow for GET |
| 119 | `NEXT-HANDLER-001` | [src/app/api/stats/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/stats/route.ts#L10) | Unresolved result flow for GET |
| 120 | `NEXT-HANDLER-001` | [src/app/api/stats/site/route.ts:24](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/stats/site/route.ts#L24) | Unresolved result flow for GET |
| 121 | `NEXT-HANDLER-001` | [src/app/api/tags/popular/route.ts:6](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/tags/popular/route.ts#L6) | Unresolved result flow for GET |
| 122 | `NEXT-HANDLER-001` | [src/app/api/tags/route.ts:13](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/tags/route.ts#L13) | Unresolved result flow for GET |
| 123 | `NEXT-HANDLER-001` | [src/app/api/users/\[username\]/free-posts/route.ts:23](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/users/%5Busername%5D/free-posts/route.ts#L23) | Unresolved result flow for GET |
| 124 | `NEXT-HANDLER-001` | [src/app/api/users/\[username\]/posts/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/users/%5Busername%5D/posts/route.ts#L9) | Unresolved result flow for GET |
| 125 | `NEXT-HANDLER-001` | [src/app/api/users/\[username\]/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/users/%5Busername%5D/route.ts#L9) | Unresolved result flow for GET |
| 126 | `NEXT-HANDLER-001` | [src/app/api/users/avatar/route.ts:9](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/users/avatar/route.ts#L9) | Unresolved result flow for POST |
| 127 | `NEXT-HANDLER-001` | [src/app/api/users/avatar/route.ts:138](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/users/avatar/route.ts#L138) | Unresolved result flow for DELETE |
| 128 | `NEXT-HANDLER-001` | [src/app/api/users/profile/route.ts:10](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/users/profile/route.ts#L10) | Unresolved result flow for GET |
| 129 | `NEXT-HANDLER-001` | [src/app/api/users/profile/route.ts:63](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/users/profile/route.ts#L63) | Unresolved result flow for PUT |
| 130 | `NEXT-HANDLER-001` | [src/app/api/users/search/route.ts:5](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/users/search/route.ts#L5) | Unresolved result flow for GET |
| 131 | `NEXT-HANDLER-001` | [src/app/api/users/stats/\[id\]/route.ts:23](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/api/users/stats/%5Bid%5D/route.ts#L23) | Unresolved result flow for GET |
| 132 | `NEXT-IMAGE-001` | [src/components/ui/optimized-image.tsx:110](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/ui/optimized-image.tsx#L110) | Cannot verify next/image#default width, height |
| 133 | `NEXT-IMAGE-001` | [src/components/ui/project-showcase.tsx:142](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/ui/project-showcase.tsx#L142) | Cannot verify next/image#default width, height |
| 134 | `NEXT-IMAGE-001` | [src/components/ui/project-showcase.tsx:200](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/ui/project-showcase.tsx#L200) | Cannot verify next/image#default width, height |
| 135 | `NEXT-LINK-001` | [src/app/admin/layout.tsx:91](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/admin/layout.tsx#L91) | Cannot verify next/link#default href, as |
| 136 | `NEXT-LINK-001` | [src/components/navigation/BottomNav.tsx:34](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/navigation/BottomNav.tsx#L34) | Cannot verify next/link#default href, as |
| 137 | `NEXT-LINK-001` | [src/components/navigation/Breadcrumb.tsx:33](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/navigation/Breadcrumb.tsx#L33) | Cannot verify next/link#default href, as |
| 138 | `NEXT-LINK-001` | [src/components/ui/developer-profile.tsx:200](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/ui/developer-profile.tsx#L200) | Cannot verify next/link#default href, as |
| 139 | `NEXT-LINK-001` | [src/components/ui/header.tsx:138](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/ui/header.tsx#L138) | Cannot verify next/link#default href, as |
| 140 | `NEXT-LINK-001` | [src/components/ui/header.tsx:394](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/ui/header.tsx#L394) | Cannot verify next/link#default href, as |
| 141 | `NEXT-LINK-001` | [src/components/ui/project-showcase.tsx:345](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/ui/project-showcase.tsx#L345) | Cannot verify next/link#default href, as |
| 142 | `NEXT-LINK-001` | [src/components/ui/project-showcase.tsx:354](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/ui/project-showcase.tsx#L354) | Cannot verify next/link#default href, as |
| 143 | `NEXT-RSC-001` | [src/app/posts/category/\[category\]/page.tsx:1](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/app/posts/category/%5Bcategory%5D/page.tsx#L1) | Unresolved nested view calls |
| 144 | `REACT-007` | [src/components/ui/lazy-loader.tsx:28](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/components/ui/lazy-loader.tsx#L28) | Unresolved argument of react#lazy |
| 145 | `SUPABASE-002` | [scripts/create-test-users.js:25](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/scripts/create-test-users.js#L25) | Unresolved argument of @supabase/supabase-js#createClient |
| 146 | `SUPABASE-002` | [scripts/generate-test-token.js:27](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/scripts/generate-test-token.js#L27) | Unresolved argument of @supabase/supabase-js#createClient |
| 147 | `SUPABASE-003` | [scripts/create-test-users.js:25](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/scripts/create-test-users.js#L25) | Unresolved argument of @supabase/supabase-js#createClient |
| 148 | `SUPABASE-003` | [scripts/generate-test-token.js:27](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/scripts/generate-test-token.js#L27) | Unresolved argument of @supabase/supabase-js#createClient |
| 149 | `TQ-QUERY-002` | [src/providers/query-provider.tsx:35](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/providers/query-provider.tsx#L35) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 150 | `TQ-QUERY-006` | [src/hooks/api/admin.ts:45](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/admin.ts#L45) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 151 | `TQ-QUERY-006` | [src/hooks/api/admin.ts:54](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/admin.ts#L54) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 152 | `TQ-QUERY-006` | [src/hooks/api/admin.ts:63](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/admin.ts#L63) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 153 | `TQ-QUERY-006` | [src/hooks/api/auth.ts:38](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/auth.ts#L38) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 154 | `TQ-QUERY-006` | [src/hooks/api/communities.ts:32](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/communities.ts#L32) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 155 | `TQ-QUERY-006` | [src/hooks/api/communities.ts:41](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/communities.ts#L41) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 156 | `TQ-QUERY-006` | [src/hooks/api/communities.ts:51](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/communities.ts#L51) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 157 | `TQ-QUERY-006` | [src/hooks/api/communities.ts:61](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/communities.ts#L61) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 158 | `TQ-QUERY-006` | [src/hooks/api/communities.ts:71](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/communities.ts#L71) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 159 | `TQ-QUERY-006` | [src/hooks/api/posts.ts:38](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/posts.ts#L38) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 160 | `TQ-QUERY-006` | [src/hooks/api/posts.ts:47](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/posts.ts#L47) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 161 | `TQ-QUERY-006` | [src/hooks/api/posts.ts:57](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/posts.ts#L57) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 162 | `TQ-QUERY-006` | [src/hooks/api/posts.ts:67](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/posts.ts#L67) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 163 | `TQ-QUERY-012` | [src/hooks/api/auth.ts:38](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/auth.ts#L38) | Cannot verify @tanstack/react-query#useQuery enabled |
| 164 | `TQ-QUERY-012` | [src/hooks/api/communities.ts:41](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/communities.ts#L41) | Cannot verify @tanstack/react-query#useQuery enabled |
| 165 | `TQ-QUERY-012` | [src/hooks/api/communities.ts:51](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/communities.ts#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 166 | `TQ-QUERY-012` | [src/hooks/api/communities.ts:61](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/communities.ts#L61) | Cannot verify @tanstack/react-query#useQuery enabled |
| 167 | `TQ-QUERY-012` | [src/hooks/api/communities.ts:71](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/communities.ts#L71) | Cannot verify @tanstack/react-query#useQuery enabled |
| 168 | `TQ-QUERY-012` | [src/hooks/api/communities.ts:209](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/communities.ts#L209) | Cannot verify @tanstack/react-query#useQuery enabled |
| 169 | `TQ-QUERY-012` | [src/hooks/api/posts.ts:47](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/posts.ts#L47) | Cannot verify @tanstack/react-query#useQuery enabled |
| 170 | `TQ-QUERY-012` | [src/hooks/api/posts.ts:57](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/posts.ts#L57) | Cannot verify @tanstack/react-query#useQuery enabled |
| 171 | `TQ-QUERY-012` | [src/hooks/api/posts.ts:67](https://github.com/Mrbaeksang/developer-community/blob/58eee90e7108db92c6c6fdcb6889e77db366ad73/src/hooks/api/posts.ts#L67) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.4.2 | 0 | 375 | 134 | 1,616 |
| `@tanstack/react-query` | 5.83.0 | 0 | 234 | 23 | 0 |
| `react` | 19.1.0 | 0 | 196 | 1 | 0 |
| `zod` | 4.0.5 | 0 | 84 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 3 | 9 | 0 |
| `@supabase/supabase-js` | 2.52.0 | 0 | 2 | 4 | 0 |
| `react-hook-form` | 7.60.0 | 0 | 5 | 0 | 0 |
| `react-dom` | 19.1.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.11 | 0 | 0 | 0 | 0 |
| `zustand` | 5.0.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **899** | **171** | **1,616** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 0 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 3 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 1 | 6 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 586 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 107 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 586 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 46 | 0 | 10 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 1 | 23 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 17 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 121 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 121 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 72 | 8 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 28 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 100 | 1 | 23 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 121 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 109 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 27 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 54 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 57 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 81 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 61 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 9 | 13 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 13 | 9 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 61 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 22 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 20 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 58 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss`, `zustand` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/core`, `@dnd-kit/sortable`, `@eslint/eslintrc`, `@faker-js/faker`, `@hookform/resolvers`, `@hugeicons/react`, `@playwright/test`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@supabase/ssr`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `@types/dompurify`, `@types/node`, `@types/react`, `@types/react-dom`, `@upstash/ratelimit`, `@upstash/redis`, `class-variance-authority`, `clsx`, `cross-env`, `dompurify`, `eslint`, `eslint-config-next`, `isomorphic-dompurify`, `lucide-react`, `react-markdown`, `remark-gfm`, `sonner`, `tailwind-merge`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Mrbaeksang/developer-community.git
cd developer-community
git checkout 58eee90e7108db92c6c6fdcb6889e77db366ad73
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
