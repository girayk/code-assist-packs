# IntegerAlex/synn

The scan reported no problems. 179 of the 1,866 checks stayed open.

| | |
|---|---|
| Project | [IntegerAlex/synn](https://github.com/IntegerAlex/synn) |
| Commit | [`05f25fe`](https://github.com/IntegerAlex/synn/tree/05f25fee5d336e556483bb08719123efe1ce4cd3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 182 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,866 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 966 | The code follows the rule |
| Open | 179 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 721 | The rule does not concern this place or the installed version |
| **Total** | **1,866** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [IntegerAlex__synn.csv](IntegerAlex__synn.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 47 | Another function builds it. |
| The call cannot be followed | 47 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 40 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The code may not run | 32 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 8 | It comes from other components or from a condition. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **179** | |

<details>
<summary>All 179 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-006` | [src/app/api/webhook/route.ts:164](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/webhook/route.ts#L164) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 2 | `DRIZZLE-006` | [src/lib/services/githubSync.ts:136](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/services/githubSync.ts#L136) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 3 | `DRIZZLE-006` | [src/lib/services/githubSync.ts:212](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/services/githubSync.ts#L212) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 4 | `DRIZZLE-018` | [src/app/api/webhook/route.ts:170](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/webhook/route.ts#L170) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 5 | `DRIZZLE-018` | [src/lib/services/activityLogger.ts:226](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/services/activityLogger.ts#L226) | Unresolved argument of drizzle-orm/node-postgres#drizzle |
| 6 | `DRIZZLE-018` | [src/lib/services/githubSync.ts:147](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/services/githubSync.ts#L147) | A condition decides whether drizzle-orm/node-postgres#drizzle runs |
| 7 | `NEXT-ACTION-001` | [src/components/CommitDetails.tsx:32](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/CommitDetails.tsx#L32) | Conditional module reachability |
| 8 | `NEXT-ACTION-001` | [src/components/CommitDetails/FileTree.tsx:23](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/CommitDetails/FileTree.tsx#L23) | Conditional module reachability |
| 9 | `NEXT-ACTION-001` | [src/components/FileViewerModal.tsx:182](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/FileViewerModal.tsx#L182) | Conditional module reachability |
| 10 | `NEXT-ACTION-001` | [src/components/layout/FileTree.tsx:18](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/layout/FileTree.tsx#L18) | Conditional module reachability |
| 11 | `NEXT-ACTION-001` | [src/components/layout/Sidebar.tsx:11](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/layout/Sidebar.tsx#L11) | Conditional module reachability |
| 12 | `NEXT-ACTION-001` | [src/components/tabs/DiffView.tsx:547](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/tabs/DiffView.tsx#L547) | Conditional module reachability |
| 13 | `NEXT-ACTION-001` | [src/components/tabs/InsightsTab.tsx:120](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/tabs/InsightsTab.tsx#L120) | Conditional module reachability |
| 14 | `NEXT-ACTION-001` | [src/components/tabs/IssuesTab.tsx:474](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/tabs/IssuesTab.tsx#L474) | Conditional module reachability |
| 15 | `NEXT-ACTION-001` | [src/components/tabs/PullRequestsTab.tsx:662](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/tabs/PullRequestsTab.tsx#L662) | Conditional module reachability |
| 16 | `NEXT-ACTION-001` | [src/components/ui/CollapsibleSection.tsx:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/ui/CollapsibleSection.tsx#L6) | Conditional module reachability |
| 17 | `NEXT-ACTION-001` | [src/lib/fileTree.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/fileTree.ts#L5) | Conditional module reachability |
| 18 | `NEXT-ACTION-001` | [src/lib/utils/diffHighlighter.ts:25](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/utils/diffHighlighter.ts#L25) | Conditional module reachability |
| 19 | `NEXT-ACTION-001` | [src/lib/utils/diffHighlighter.ts:71](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/utils/diffHighlighter.ts#L71) | Conditional module reachability |
| 20 | `NEXT-ACTION-001` | [src/lib/utils/sanitize.ts:12](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/utils/sanitize.ts#L12) | Conditional module reachability |
| 21 | `NEXT-ACTION-001` | [src/lib/utils/sanitize.ts:25](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/utils/sanitize.ts#L25) | Conditional module reachability |
| 22 | `NEXT-ACTION-001` | [src/lib/utils/timeAgo.ts:4](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/utils/timeAgo.ts#L4) | Conditional module reachability |
| 23 | `NEXT-CACHE-001` | [src/components/CommitDetails.tsx:32](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/CommitDetails.tsx#L32) | Conditional module reachability |
| 24 | `NEXT-CACHE-001` | [src/components/CommitDetails/FileTree.tsx:23](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/CommitDetails/FileTree.tsx#L23) | Conditional module reachability |
| 25 | `NEXT-CACHE-001` | [src/components/FileViewerModal.tsx:182](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/FileViewerModal.tsx#L182) | Conditional module reachability |
| 26 | `NEXT-CACHE-001` | [src/components/layout/FileTree.tsx:18](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/layout/FileTree.tsx#L18) | Conditional module reachability |
| 27 | `NEXT-CACHE-001` | [src/components/layout/Sidebar.tsx:11](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/layout/Sidebar.tsx#L11) | Conditional module reachability |
| 28 | `NEXT-CACHE-001` | [src/components/tabs/DiffView.tsx:547](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/tabs/DiffView.tsx#L547) | Conditional module reachability |
| 29 | `NEXT-CACHE-001` | [src/components/tabs/InsightsTab.tsx:120](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/tabs/InsightsTab.tsx#L120) | Conditional module reachability |
| 30 | `NEXT-CACHE-001` | [src/components/tabs/IssuesTab.tsx:474](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/tabs/IssuesTab.tsx#L474) | Conditional module reachability |
| 31 | `NEXT-CACHE-001` | [src/components/tabs/PullRequestsTab.tsx:662](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/tabs/PullRequestsTab.tsx#L662) | Conditional module reachability |
| 32 | `NEXT-CACHE-001` | [src/components/ui/CollapsibleSection.tsx:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/ui/CollapsibleSection.tsx#L6) | Conditional module reachability |
| 33 | `NEXT-CACHE-001` | [src/lib/fileTree.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/fileTree.ts#L5) | Conditional module reachability |
| 34 | `NEXT-CACHE-001` | [src/lib/utils/diffHighlighter.ts:25](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/utils/diffHighlighter.ts#L25) | Conditional module reachability |
| 35 | `NEXT-CACHE-001` | [src/lib/utils/diffHighlighter.ts:71](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/utils/diffHighlighter.ts#L71) | Conditional module reachability |
| 36 | `NEXT-CACHE-001` | [src/lib/utils/sanitize.ts:12](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/utils/sanitize.ts#L12) | Conditional module reachability |
| 37 | `NEXT-CACHE-001` | [src/lib/utils/sanitize.ts:25](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/utils/sanitize.ts#L25) | Conditional module reachability |
| 38 | `NEXT-CACHE-001` | [src/lib/utils/timeAgo.ts:4](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/utils/timeAgo.ts#L4) | Conditional module reachability |
| 39 | `NEXT-FETCH-001` | [src/app/blogs/\[slug\]/page.tsx:1](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/blogs/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 40 | `NEXT-FETCH-001` | [src/app/blogs/page.tsx:1](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/blogs/page.tsx#L1) | Unresolved nested view calls |
| 41 | `NEXT-FETCH-001` | [src/app/faq/page.tsx:1](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/faq/page.tsx#L1) | Unresolved nested view calls |
| 42 | `NEXT-FETCH-001` | [src/app/roadmap/page.tsx:1](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/roadmap/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-HANDLER-001` | [src/app/api/admin/decrypt/route.ts:31](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/admin/decrypt/route.ts#L31) | Unresolved result flow for POST |
| 44 | `NEXT-HANDLER-001` | [src/app/api/admin/github-usage/route.ts:17](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/admin/github-usage/route.ts#L17) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [src/app/api/admin/logs/route.ts:12](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/admin/logs/route.ts#L12) | Unresolved result flow for GET |
| 46 | `NEXT-HANDLER-001` | [src/app/api/auth/pk/challenge/route.ts:4](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/auth/pk/challenge/route.ts#L4) | Unresolved result flow for GET |
| 47 | `NEXT-HANDLER-001` | [src/app/api/auth/pk/logout/route.ts:4](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/auth/pk/logout/route.ts#L4) | Unresolved result flow for POST |
| 48 | `NEXT-HANDLER-001` | [src/app/api/auth/pk/verify/route.ts:9](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/auth/pk/verify/route.ts#L9) | Unresolved result flow for POST |
| 49 | `NEXT-HANDLER-001` | [src/app/api/contributions/route.ts:14](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/contributions/route.ts#L14) | Unresolved result flow for GET |
| 50 | `NEXT-HANDLER-001` | [src/app/api/contributions/sync/route.ts:12](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/contributions/sync/route.ts#L12) | Unresolved result flow for POST |
| 51 | `NEXT-HANDLER-001` | [src/app/api/dashboard/alerts/route.ts:8](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/dashboard/alerts/route.ts#L8) | Unresolved result flow for GET |
| 52 | `NEXT-HANDLER-001` | [src/app/api/dashboard/logs/route.ts:32](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/dashboard/logs/route.ts#L32) | Unresolved result flow for GET |
| 53 | `NEXT-HANDLER-001` | [src/app/api/dashboard/usage/route.ts:15](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/dashboard/usage/route.ts#L15) | Unresolved result flow for GET |
| 54 | `NEXT-HANDLER-001` | [src/app/api/dashboard/users/route.ts:7](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/dashboard/users/route.ts#L7) | Unresolved result flow for GET |
| 55 | `NEXT-HANDLER-001` | [src/app/api/fingerprint/route.ts:18](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/fingerprint/route.ts#L18) | Unresolved result flow for POST |
| 56 | `NEXT-HANDLER-001` | [src/app/api/gdpr/delete/route.ts:26](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/gdpr/delete/route.ts#L26) | Unresolved result flow for DELETE |
| 57 | `NEXT-HANDLER-001` | [src/app/api/gdpr/delete/route.ts:161](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/gdpr/delete/route.ts#L161) | Unresolved result flow for GET |
| 58 | `NEXT-HANDLER-001` | [src/app/api/gdpr/export/route.ts:19](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/gdpr/export/route.ts#L19) | Unresolved result flow for GET |
| 59 | `NEXT-HANDLER-001` | [src/app/api/git/blame/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/blame/route.ts#L6) | Unresolved result flow for GET |
| 60 | `NEXT-HANDLER-001` | [src/app/api/git/branches/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/branches/route.ts#L6) | Unresolved result flow for GET |
| 61 | `NEXT-HANDLER-001` | [src/app/api/git/checkout/route.ts:12](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/checkout/route.ts#L12) | Unresolved result flow for POST |
| 62 | `NEXT-HANDLER-001` | [src/app/api/git/commits/\[hash\]/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/commits/%5Bhash%5D/route.ts#L6) | Unresolved result flow for GET |
| 63 | `NEXT-HANDLER-001` | [src/app/api/git/commits/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/commits/route.ts#L6) | Unresolved result flow for GET |
| 64 | `NEXT-HANDLER-001` | [src/app/api/git/file-contents/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/file-contents/route.ts#L6) | Unresolved result flow for GET |
| 65 | `NEXT-HANDLER-001` | [src/app/api/git/file-history/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/file-history/route.ts#L6) | Unresolved result flow for GET |
| 66 | `NEXT-HANDLER-001` | [src/app/api/git/files/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/files/route.ts#L6) | Unresolved result flow for GET |
| 67 | `NEXT-HANDLER-001` | [src/app/api/git/graph/route.ts:20](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/graph/route.ts#L20) | Unresolved result flow for GET |
| 68 | `NEXT-HANDLER-001` | [src/app/api/git/repo/route.ts:25](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/repo/route.ts#L25) | Unresolved result flow for GET |
| 69 | `NEXT-HANDLER-001` | [src/app/api/git/repo/route.ts:144](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/repo/route.ts#L144) | Unresolved result flow for POST |
| 70 | `NEXT-HANDLER-001` | [src/app/api/git/search/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/search/route.ts#L6) | Unresolved result flow for GET |
| 71 | `NEXT-HANDLER-001` | [src/app/api/github/branches/compare/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/branches/compare/route.ts#L5) | Unresolved result flow for GET |
| 72 | `NEXT-HANDLER-001` | [src/app/api/github/branches/route.ts:11](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/branches/route.ts#L11) | Unresolved result flow for GET |
| 73 | `NEXT-HANDLER-001` | [src/app/api/github/insights/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/insights/route.ts#L5) | Unresolved result flow for GET |
| 74 | `NEXT-HANDLER-001` | [src/app/api/github/issues/\[number\]/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/issues/%5Bnumber%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 75 | `NEXT-HANDLER-001` | [src/app/api/github/issues/comments/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/issues/comments/route.ts#L5) | Unresolved result flow for GET |
| 76 | `NEXT-HANDLER-001` | [src/app/api/github/issues/comments/route.ts:75](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/issues/comments/route.ts#L75) | Unresolved result flow for POST |
| 77 | `NEXT-HANDLER-001` | [src/app/api/github/issues/route.ts:105](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/issues/route.ts#L105) | Unresolved result flow for POST |
| 78 | `NEXT-HANDLER-001` | [src/app/api/github/pulls/\[number\]/diff/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/%5Bnumber%5D/diff/route.ts#L5) | Unresolved result flow for GET |
| 79 | `NEXT-HANDLER-001` | [src/app/api/github/pulls/\[number\]/files/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/%5Bnumber%5D/files/route.ts#L5) | Unresolved result flow for GET |
| 80 | `NEXT-HANDLER-001` | [src/app/api/github/pulls/\[number\]/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/%5Bnumber%5D/route.ts#L5) | Unresolved result flow for GET |
| 81 | `NEXT-HANDLER-001` | [src/app/api/github/pulls/\[number\]/route.ts:111](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/%5Bnumber%5D/route.ts#L111) | Unresolved result flow for PATCH |
| 82 | `NEXT-HANDLER-001` | [src/app/api/github/pulls/merge/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/merge/route.ts#L5) | Unresolved result flow for POST |
| 83 | `NEXT-HANDLER-001` | [src/app/api/github/pulls/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/route.ts#L5) | Unresolved result flow for GET |
| 84 | `NEXT-HANDLER-001` | [src/app/api/github/repos/route.ts:9](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/repos/route.ts#L9) | Unresolved result flow for GET |
| 85 | `NEXT-HANDLER-001` | [src/app/api/health/route.ts:12](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/health/route.ts#L12) | Unresolved result flow for GET |
| 86 | `NEXT-HANDLER-001` | [src/app/api/share/\[id\]/route.ts:13](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/share/%5Bid%5D/route.ts#L13) | Unresolved result flow for GET |
| 87 | `NEXT-HANDLER-001` | [src/app/api/share/route.ts:21](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/share/route.ts#L21) | Unresolved result flow for POST |
| 88 | `NEXT-HANDLER-001` | [src/app/api/webhook/route.ts:15](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/webhook/route.ts#L15) | Unresolved result flow for POST |
| 89 | `NEXT-HANDLER-001` | [src/lib/api/route.ts:24](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/lib/api/route.ts#L24) | Unresolved result flow for GET |
| 90 | `NEXT-ISR-001` | [src/app/api/admin/decrypt/route.ts:31](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/admin/decrypt/route.ts#L31) | Unsupported invocation path |
| 91 | `NEXT-ISR-001` | [src/app/api/admin/github-usage/route.ts:17](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/admin/github-usage/route.ts#L17) | Unresolved invocation target |
| 92 | `NEXT-ISR-001` | [src/app/api/admin/logs/route.ts:12](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/admin/logs/route.ts#L12) | Unsupported invocation path |
| 93 | `NEXT-ISR-001` | [src/app/api/auth/pk/challenge/route.ts:4](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/auth/pk/challenge/route.ts#L4) | Unresolved invocation target |
| 94 | `NEXT-ISR-001` | [src/app/api/auth/pk/logout/route.ts:4](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/auth/pk/logout/route.ts#L4) | Unresolved invocation target |
| 95 | `NEXT-ISR-001` | [src/app/api/auth/pk/verify/route.ts:9](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/auth/pk/verify/route.ts#L9) | Unsupported invocation path |
| 96 | `NEXT-ISR-001` | [src/app/api/contributions/route.ts:14](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/contributions/route.ts#L14) | Unsupported invocation path |
| 97 | `NEXT-ISR-001` | [src/app/api/contributions/sync/route.ts:12](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/contributions/sync/route.ts#L12) | Unsupported invocation path |
| 98 | `NEXT-ISR-001` | [src/app/api/dashboard/alerts/route.ts:8](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/dashboard/alerts/route.ts#L8) | Unsupported invocation path |
| 99 | `NEXT-ISR-001` | [src/app/api/dashboard/logs/route.ts:32](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/dashboard/logs/route.ts#L32) | Unsupported invocation path |
| 100 | `NEXT-ISR-001` | [src/app/api/dashboard/usage/route.ts:15](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/dashboard/usage/route.ts#L15) | Unsupported invocation path |
| 101 | `NEXT-ISR-001` | [src/app/api/dashboard/users/route.ts:7](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/dashboard/users/route.ts#L7) | Unsupported invocation path |
| 102 | `NEXT-ISR-001` | [src/app/api/fingerprint/route.ts:18](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/fingerprint/route.ts#L18) | Unsupported invocation path |
| 103 | `NEXT-ISR-001` | [src/app/api/gdpr/delete/route.ts:26](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/gdpr/delete/route.ts#L26) | Unsupported invocation path |
| 104 | `NEXT-ISR-001` | [src/app/api/gdpr/delete/route.ts:161](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/gdpr/delete/route.ts#L161) | Unsupported invocation path |
| 105 | `NEXT-ISR-001` | [src/app/api/gdpr/export/route.ts:19](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/gdpr/export/route.ts#L19) | Unsupported invocation path |
| 106 | `NEXT-ISR-001` | [src/app/api/git/blame/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/blame/route.ts#L6) | Unsupported invocation path |
| 107 | `NEXT-ISR-001` | [src/app/api/git/branches/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/branches/route.ts#L6) | Unsupported invocation path |
| 108 | `NEXT-ISR-001` | [src/app/api/git/checkout/route.ts:12](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/checkout/route.ts#L12) | Unsupported invocation path |
| 109 | `NEXT-ISR-001` | [src/app/api/git/commits/\[hash\]/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/commits/%5Bhash%5D/route.ts#L6) | Unsupported invocation path |
| 110 | `NEXT-ISR-001` | [src/app/api/git/commits/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/commits/route.ts#L6) | Unsupported invocation path |
| 111 | `NEXT-ISR-001` | [src/app/api/git/file-contents/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/file-contents/route.ts#L6) | Unsupported invocation path |
| 112 | `NEXT-ISR-001` | [src/app/api/git/file-history/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/file-history/route.ts#L6) | Unsupported invocation path |
| 113 | `NEXT-ISR-001` | [src/app/api/git/files/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/files/route.ts#L6) | Unsupported invocation path |
| 114 | `NEXT-ISR-001` | [src/app/api/git/graph/route.ts:20](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/graph/route.ts#L20) | Unresolved invocation target |
| 115 | `NEXT-ISR-001` | [src/app/api/git/repo/route.ts:25](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/repo/route.ts#L25) | Unresolved invocation target |
| 116 | `NEXT-ISR-001` | [src/app/api/git/repo/route.ts:144](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/repo/route.ts#L144) | Unresolved invocation target |
| 117 | `NEXT-ISR-001` | [src/app/api/git/search/route.ts:6](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/git/search/route.ts#L6) | Unsupported invocation path |
| 118 | `NEXT-ISR-001` | [src/app/api/github/branches/compare/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/branches/compare/route.ts#L5) | Unresolved invocation target |
| 119 | `NEXT-ISR-001` | [src/app/api/github/branches/route.ts:11](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/branches/route.ts#L11) | Unresolved invocation target |
| 120 | `NEXT-ISR-001` | [src/app/api/github/insights/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/insights/route.ts#L5) | Unresolved invocation target |
| 121 | `NEXT-ISR-001` | [src/app/api/github/issues/\[number\]/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/issues/%5Bnumber%5D/route.ts#L5) | Unsupported invocation path |
| 122 | `NEXT-ISR-001` | [src/app/api/github/issues/comments/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/issues/comments/route.ts#L5) | Unresolved invocation target |
| 123 | `NEXT-ISR-001` | [src/app/api/github/issues/comments/route.ts:75](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/issues/comments/route.ts#L75) | Unsupported invocation path |
| 124 | `NEXT-ISR-001` | [src/app/api/github/issues/route.ts:33](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/issues/route.ts#L33) | Unsupported invocation path |
| 125 | `NEXT-ISR-001` | [src/app/api/github/issues/route.ts:105](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/issues/route.ts#L105) | Unsupported invocation path |
| 126 | `NEXT-ISR-001` | [src/app/api/github/pulls/\[number\]/diff/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/%5Bnumber%5D/diff/route.ts#L5) | Unresolved invocation target |
| 127 | `NEXT-ISR-001` | [src/app/api/github/pulls/\[number\]/files/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/%5Bnumber%5D/files/route.ts#L5) | Unresolved invocation target |
| 128 | `NEXT-ISR-001` | [src/app/api/github/pulls/\[number\]/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/%5Bnumber%5D/route.ts#L5) | Unresolved invocation target |
| 129 | `NEXT-ISR-001` | [src/app/api/github/pulls/\[number\]/route.ts:111](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/%5Bnumber%5D/route.ts#L111) | Unsupported invocation path |
| 130 | `NEXT-ISR-001` | [src/app/api/github/pulls/merge/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/merge/route.ts#L5) | Unsupported invocation path |
| 131 | `NEXT-ISR-001` | [src/app/api/github/pulls/route.ts:5](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/pulls/route.ts#L5) | Unresolved invocation target |
| 132 | `NEXT-ISR-001` | [src/app/api/github/repos/route.ts:9](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/github/repos/route.ts#L9) | Unresolved invocation target |
| 133 | `NEXT-ISR-001` | [src/app/api/health/route.ts:12](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/health/route.ts#L12) | Unresolved invocation target |
| 134 | `NEXT-ISR-001` | [src/app/api/share/\[id\]/route.ts:13](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/share/%5Bid%5D/route.ts#L13) | Unsupported invocation path |
| 135 | `NEXT-ISR-001` | [src/app/api/share/route.ts:21](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/share/route.ts#L21) | Unsupported invocation path |
| 136 | `NEXT-ISR-001` | [src/app/api/webhook/route.ts:15](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/api/webhook/route.ts#L15) | Unresolved invocation target |
| 137 | `NEXT-LINK-001` | [src/components/seo/Breadcrumbs.tsx:46](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/seo/Breadcrumbs.tsx#L46) | Cannot verify next/link#default href, as |
| 138 | `NEXT-RSC-001` | [src/app/blogs/\[slug\]/page.tsx:1](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/blogs/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 139 | `NEXT-RSC-001` | [src/app/blogs/page.tsx:1](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/blogs/page.tsx#L1) | Unresolved nested view calls |
| 140 | `NEXT-RSC-001` | [src/app/faq/page.tsx:1](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/faq/page.tsx#L1) | Unresolved nested view calls |
| 141 | `NEXT-RSC-001` | [src/app/roadmap/page.tsx:1](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/roadmap/page.tsx#L1) | Unresolved nested view calls |
| 142 | `TQ-QUERY-001` | [src/hooks/useGitHubData.ts:152](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L152) | Unresolved argument of @tanstack/react-query#useQuery |
| 143 | `TQ-QUERY-002` | [src/components/providers/QueryProvider.tsx:38](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/providers/QueryProvider.tsx#L38) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 144 | `TQ-QUERY-006` | [src/hooks/useGitData.ts:16](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L16) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 145 | `TQ-QUERY-006` | [src/hooks/useGitData.ts:39](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L39) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 146 | `TQ-QUERY-006` | [src/hooks/useGitData.ts:52](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L52) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 147 | `TQ-QUERY-006` | [src/hooks/useGitData.ts:69](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L69) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 148 | `TQ-QUERY-006` | [src/hooks/useGitData.ts:100](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L100) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 149 | `TQ-QUERY-006` | [src/hooks/useGitData.ts:112](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L112) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 150 | `TQ-QUERY-006` | [src/hooks/useGitData.ts:126](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L126) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 151 | `TQ-QUERY-006` | [src/hooks/useGitData.ts:141](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L141) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 152 | `TQ-QUERY-006` | [src/hooks/useGitHubData.ts:128](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L128) | Cannot verify @tanstack/react-query#queryOptions queryKey |
| 153 | `TQ-QUERY-006` | [src/hooks/useGitHubData.ts:152](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L152) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 154 | `TQ-QUERY-012` | [src/app/dashboard/DashboardClient.tsx:139](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/dashboard/DashboardClient.tsx#L139) | Cannot verify @tanstack/react-query#useQuery enabled |
| 155 | `TQ-QUERY-012` | [src/app/dashboard/DashboardClient.tsx:169](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/dashboard/DashboardClient.tsx#L169) | Cannot verify @tanstack/react-query#useQuery enabled |
| 156 | `TQ-QUERY-012` | [src/app/dashboard/DashboardClient.tsx:184](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/dashboard/DashboardClient.tsx#L184) | Cannot verify @tanstack/react-query#useQuery enabled |
| 157 | `TQ-QUERY-012` | [src/app/profile/page.tsx:17](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/profile/page.tsx#L17) | Cannot verify @tanstack/react-query#useQuery enabled |
| 158 | `TQ-QUERY-012` | [src/app/share/\[id\]/page.tsx:58](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/app/share/%5Bid%5D/page.tsx#L58) | Cannot verify @tanstack/react-query#useQuery enabled |
| 159 | `TQ-QUERY-012` | [src/components/RepoSelector.tsx:107](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/components/RepoSelector.tsx#L107) | Cannot verify @tanstack/react-query#useQuery enabled |
| 160 | `TQ-QUERY-012` | [src/hooks/useGitData.ts:16](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L16) | Cannot verify @tanstack/react-query#useQuery enabled |
| 161 | `TQ-QUERY-012` | [src/hooks/useGitData.ts:39](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L39) | Cannot verify @tanstack/react-query#useQuery enabled |
| 162 | `TQ-QUERY-012` | [src/hooks/useGitData.ts:52](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L52) | Cannot verify @tanstack/react-query#useQuery enabled |
| 163 | `TQ-QUERY-012` | [src/hooks/useGitData.ts:69](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L69) | Cannot verify @tanstack/react-query#useQuery enabled |
| 164 | `TQ-QUERY-012` | [src/hooks/useGitData.ts:100](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L100) | Cannot verify @tanstack/react-query#useQuery enabled |
| 165 | `TQ-QUERY-012` | [src/hooks/useGitData.ts:112](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L112) | Cannot verify @tanstack/react-query#useQuery enabled |
| 166 | `TQ-QUERY-012` | [src/hooks/useGitData.ts:126](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L126) | Cannot verify @tanstack/react-query#useQuery enabled |
| 167 | `TQ-QUERY-012` | [src/hooks/useGitData.ts:141](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitData.ts#L141) | Cannot verify @tanstack/react-query#useQuery enabled |
| 168 | `TQ-QUERY-012` | [src/hooks/useGitHubData.ts:152](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L152) | Cannot verify @tanstack/react-query#useQuery enabled |
| 169 | `TQ-QUERY-012` | [src/hooks/useGitHubData.ts:181](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L181) | Cannot verify @tanstack/react-query#useQuery enabled |
| 170 | `TQ-QUERY-012` | [src/hooks/useGitHubData.ts:229](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L229) | Cannot verify @tanstack/react-query#useQuery enabled |
| 171 | `TQ-QUERY-012` | [src/hooks/useGitHubData.ts:249](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L249) | Cannot verify @tanstack/react-query#useQuery enabled |
| 172 | `TQ-QUERY-012` | [src/hooks/useGitHubData.ts:285](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L285) | Cannot verify @tanstack/react-query#useQuery enabled |
| 173 | `TQ-QUERY-012` | [src/hooks/useGitHubData.ts:330](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L330) | Cannot verify @tanstack/react-query#useQuery enabled |
| 174 | `TQ-QUERY-012` | [src/hooks/useGitHubData.ts:376](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L376) | Cannot verify @tanstack/react-query#useQuery enabled |
| 175 | `TQ-QUERY-014` | [src/hooks/useGitHubData.ts:152](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L152) | Cannot verify @tanstack/react-query#useQuery onSuccess, onError, onSettled |
| 176 | `TQ-QUERY-015` | [src/hooks/useGitHubData.ts:152](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L152) | Cannot verify @tanstack/react-query#useQuery useErrorBoundary |
| 177 | `TQ-QUERY-016` | [src/hooks/useGitHubData.ts:152](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L152) | Cannot verify @tanstack/react-query#useQuery cacheTime |
| 178 | `TQ-QUERY-017` | [src/hooks/useGitHubData.ts:152](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L152) | Cannot verify @tanstack/react-query#useQuery keepPreviousData |
| 179 | `TQ-QUERY-019` | [src/hooks/useGitHubData.ts:152](https://github.com/IntegerAlex/synn/blob/05f25fee5d336e556483bb08719123efe1ce4cd3/src/hooks/useGitHubData.ts#L152) | Cannot verify @tanstack/react-query#useQuery isDataEqual |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.6 | 0 | 223 | 135 | 672 |
| `drizzle-orm` | 0.45.2 | 0 | 232 | 6 | 0 |
| `@tanstack/react-query` | 5.100.10 | 0 | 183 | 38 | 0 |
| `react` | 19.2.6 | 0 | 218 | 0 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 52 | 0 | 16 |
| `vitest` | 4.1.6 | 0 | 0 | 0 | 31 |
| `zod` | 4.4.3 | 0 | 29 | 0 | 0 |
| `@clerk/nextjs` | 7.3.7 | 0 | 25 | 0 | 2 |
| `zustand` | 5.0.13 | 0 | 4 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.6 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **966** | **179** | **721** |

<details>
<summary>Results by rule (73 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-005`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) | 0 | 0 | 0 | 2 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 18 | 0 | 0 |
| [`CLERK-NEXT-008`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/clerkClient.ts#L13-L36) | 0 | 7 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 9 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 2 | 3 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-009`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-010`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/node-postgres/driver.ts#L91-L140) | 0 | 1 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 212 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 5 | 3 | 0 |
| [`DRIZZLE-020`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L369-L389) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 1 | 16 | 249 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 55 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 16 | 250 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 22 | 0 | 14 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 4 | 11 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 11 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 47 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 5 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 47 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 31 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 18 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 77 | 4 | 11 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 47 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 60 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 17 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 24 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 36 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 47 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 110 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 16 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 16 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 16 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 2 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 16 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 31 | 1 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-005`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/packages/react-query/src/queryOptions.ts#L241-L252) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 15 | 10 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 3 | 21 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 1 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 31 | 1 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 1 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 1 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 24 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 6 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 8 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 3 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 13 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 1 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 4 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 16 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.6 (rules cover 5.x).
- **No matching code.** The rules for `pg`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@radix-ui/react-slot`, `@tailwindcss/postcss`, `@tanstack/react-query-devtools`, `@tanstack/react-virtual`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/cytoscape`, `@types/node`, `@types/pg`, `@types/prismjs`, `@types/react`, `@types/react-dom`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `cytoscape`, `diff`, `dompurify`, `dotenv`, `drizzle-kit`, `fingerprint-oss`, `framer-motion`, `html-to-image`, `jsdom`, `lucide-react`, `prismjs`, `svix`, `tailwind-merge`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/IntegerAlex/synn.git
cd synn
git checkout 05f25fee5d336e556483bb08719123efe1ce4cd3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
