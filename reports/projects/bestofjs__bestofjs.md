# bestofjs/bestofjs

The scan reported no problems. 90 of the 2,639 checks stayed open.

| | |
|---|---|
| Project | [bestofjs/bestofjs](https://github.com/bestofjs/bestofjs), "Best of JS monorepo" |
| Commit | [`3538eac`](https://github.com/bestofjs/bestofjs/tree/3538eacbe02ae3ceaa773daca1fa63ce57da0e18) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 780 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,639 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 980 | The code follows the rule |
| Open | 90 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,569 | The rule does not concern this place or the installed version |
| **Total** | **2,639** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bestofjs__bestofjs.csv](bestofjs__bestofjs.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 29 | Another function builds it. |
| The call cannot be followed | 26 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **90** | |

<details>
<summary>All 90 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-006` | [packages/core/src/services/projects/update.ts:12](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/packages/core/src/services/projects/update.ts#L12) | Unresolved argument of drizzle-orm/neon-serverless#drizzle |
| 2 | `DRIZZLE-006` | [packages/core/src/services/tags/update.ts:28](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/packages/core/src/services/tags/update.ts#L28) | Unresolved argument of drizzle-orm/neon-serverless#drizzle |
| 3 | `DRIZZLE-018` | [packages/core/src/services/projects/tags.ts:37](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/packages/core/src/services/projects/tags.ts#L37) | Unresolved argument of drizzle-orm/neon-serverless#drizzle |
| 4 | `NEXT-FETCH-001` | [apps/admin/src/app/(dashboard)/tags/\[slug\]/page.tsx:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/app/%28dashboard%29/tags/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [apps/admin/src/app/(dashboard)/tags/page.tsx:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/app/%28dashboard%29/tags/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [apps/admin/src/app/(dashboard)/tags/tree/page.tsx:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/app/%28dashboard%29/tags/tree/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-FETCH-001` | [apps/admin/src/app/layout.tsx:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 8 | `NEXT-FETCH-001` | [apps/web/src/app/layout.tsx:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 9 | `NEXT-HANDLER-001` | [apps/web/src/app/(home)/trends/monthly/markdown/route.ts:5](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/%28home%29/trends/monthly/markdown/route.ts#L5) | Unresolved result flow for GET |
| 10 | `NEXT-HANDLER-001` | [apps/web/src/app/(home)/trends/weekly/markdown/route.ts:5](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/%28home%29/trends/weekly/markdown/route.ts#L5) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [apps/web/src/app/(home)/trends/yearly/markdown/route.ts:5](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/%28home%29/trends/yearly/markdown/route.ts#L5) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [apps/web/src/app/about/markdown/route.ts:4](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/about/markdown/route.ts#L4) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [apps/web/src/app/api/featured-projects/route.ts:10](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/featured-projects/route.ts#L10) | Unresolved result flow for GET |
| 14 | `NEXT-HANDLER-001` | [apps/web/src/app/api/og/hall-of-fame/route.tsx:13](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/og/hall-of-fame/route.tsx#L13) | Unresolved result flow for GET |
| 15 | `NEXT-HANDLER-001` | [apps/web/src/app/api/og/projects/\[slug\]/route.tsx:22](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/og/projects/%5Bslug%5D/route.tsx#L22) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [apps/web/src/app/api/og/projects/route.tsx:39](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/og/projects/route.tsx#L39) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [apps/web/src/app/api/og/rankings/monthly/\[year\]/\[month\]/route.tsx:16](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/og/rankings/monthly/%5Byear%5D/%5Bmonth%5D/route.tsx#L16) | Unresolved result flow for GET |
| 18 | `NEXT-HANDLER-001` | [apps/web/src/app/api/og/route.tsx:17](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/og/route.tsx#L17) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [apps/web/src/app/api/revalidate/route.ts:5](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/revalidate/route.ts#L5) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [apps/web/src/app/api/search-data/route.ts:3](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/search-data/route.ts#L3) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [apps/web/src/app/api/stats/route.ts:8](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/stats/route.ts#L8) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [apps/web/src/app/api/tags/\[slug\]/route.tsx:8](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/tags/%5Bslug%5D/route.tsx#L8) | Unresolved result flow for GET |
| 23 | `NEXT-HANDLER-001` | [apps/web/src/app/featured/markdown/route.ts:12](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/featured/markdown/route.ts#L12) | Unresolved result flow for GET |
| 24 | `NEXT-HANDLER-001` | [apps/web/src/app/hall-of-fame/markdown/route.ts:7](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/hall-of-fame/markdown/route.ts#L7) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [apps/web/src/app/hall-of-fame/markdown/route.ts:7](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/hall-of-fame/markdown/route.ts#L7) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [apps/web/src/app/llms.txt/route.ts:2](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/llms.txt/route.ts#L2) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [apps/web/src/app/markdown/not-found/route.ts:4](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/markdown/not-found/route.ts#L4) | Unresolved result for GET |
| 28 | `NEXT-HANDLER-001` | [apps/web/src/app/markdown/route.ts:7](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/markdown/route.ts#L7) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [apps/web/src/app/privacy/markdown/route.ts:4](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/privacy/markdown/route.ts#L4) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [apps/web/src/app/projects/\[slug\]/markdown/route.ts:12](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/projects/%5Bslug%5D/markdown/route.ts#L12) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [apps/web/src/app/projects/markdown/route.ts:13](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/projects/markdown/route.ts#L13) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [apps/web/src/app/rankings/monthly/\[year\]/\[month\]/markdown/route.ts:6](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/rankings/monthly/%5Byear%5D/%5Bmonth%5D/markdown/route.ts#L6) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [apps/web/src/app/rankings/monthly/markdown/route.ts:6](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/rankings/monthly/markdown/route.ts#L6) | Unresolved result flow for GET |
| 34 | `NEXT-HANDLER-001` | [apps/web/src/app/tags/\[tag\]/markdown/route.ts:2](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/tags/%5Btag%5D/markdown/route.ts#L2) | Unresolved result flow for GET |
| 35 | `NEXT-HANDLER-001` | [apps/web/src/app/tags/markdown/route.ts:6](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/tags/markdown/route.ts#L6) | Unresolved result flow for GET |
| 36 | `NEXT-IMAGE-001` | [apps/web/src/components/core/project-logo.tsx:72](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/components/core/project-logo.tsx#L72) | Cannot verify next/image#default width, height |
| 37 | `NEXT-IMAGE-001` | [apps/web/src/components/core/project-logo.tsx:79](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/components/core/project-logo.tsx#L79) | Cannot verify next/image#default width, height |
| 38 | `NEXT-IMAGE-001` | [apps/web/src/components/core/project-logo.tsx:99](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/components/core/project-logo.tsx#L99) | Cannot verify next/image#default width, height |
| 39 | `NEXT-ISR-001` | [apps/web/src/app/(home)/trends/monthly/markdown/route.ts:5](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/%28home%29/trends/monthly/markdown/route.ts#L5) | Unresolved invocation target |
| 40 | `NEXT-ISR-001` | [apps/web/src/app/(home)/trends/weekly/markdown/route.ts:5](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/%28home%29/trends/weekly/markdown/route.ts#L5) | Unresolved invocation target |
| 41 | `NEXT-ISR-001` | [apps/web/src/app/(home)/trends/yearly/markdown/route.ts:5](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/%28home%29/trends/yearly/markdown/route.ts#L5) | Unresolved invocation target |
| 42 | `NEXT-ISR-001` | [apps/web/src/app/about/markdown/route.ts:4](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/about/markdown/route.ts#L4) | Unsupported invocation expression |
| 43 | `NEXT-ISR-001` | [apps/web/src/app/api/featured-projects/route.ts:10](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/featured-projects/route.ts#L10) | Unsupported invocation expression |
| 44 | `NEXT-ISR-001` | [apps/web/src/app/api/og/hall-of-fame/route.tsx:13](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/og/hall-of-fame/route.tsx#L13) | Unsupported invocation expression |
| 45 | `NEXT-ISR-001` | [apps/web/src/app/api/og/projects/\[slug\]/route.tsx:22](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/og/projects/%5Bslug%5D/route.tsx#L22) | Unsupported invocation expression |
| 46 | `NEXT-ISR-001` | [apps/web/src/app/api/og/projects/route.tsx:39](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/og/projects/route.tsx#L39) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [apps/web/src/app/api/og/rankings/monthly/\[year\]/\[month\]/route.tsx:16](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/og/rankings/monthly/%5Byear%5D/%5Bmonth%5D/route.tsx#L16) | Unsupported invocation expression |
| 48 | `NEXT-ISR-001` | [apps/web/src/app/api/og/route.tsx:17](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/og/route.tsx#L17) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [apps/web/src/app/api/revalidate/route.ts:5](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/revalidate/route.ts#L5) | Unsupported invocation path |
| 50 | `NEXT-ISR-001` | [apps/web/src/app/api/search-data/route.ts:3](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/search-data/route.ts#L3) | Unsupported invocation expression |
| 51 | `NEXT-ISR-001` | [apps/web/src/app/api/stats/route.ts:8](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/stats/route.ts#L8) | Unsupported invocation expression |
| 52 | `NEXT-ISR-001` | [apps/web/src/app/api/tags/\[slug\]/route.tsx:8](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/tags/%5Bslug%5D/route.tsx#L8) | Unsupported invocation expression |
| 53 | `NEXT-ISR-001` | [apps/web/src/app/featured/markdown/route.ts:12](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/featured/markdown/route.ts#L12) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [apps/web/src/app/hall-of-fame/markdown/route.ts:7](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/hall-of-fame/markdown/route.ts#L7) | Unsupported invocation expression |
| 55 | `NEXT-ISR-001` | [apps/web/src/app/hall-of-fame/search/markdown/route.ts:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/hall-of-fame/search/markdown/route.ts#L1) | Unsupported invocation expression |
| 56 | `NEXT-ISR-001` | [apps/web/src/app/markdown/not-found/route.ts:3](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/markdown/not-found/route.ts#L3) | Unsupported invocation expression |
| 57 | `NEXT-ISR-001` | [apps/web/src/app/markdown/route.ts:7](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/markdown/route.ts#L7) | Unsupported invocation expression |
| 58 | `NEXT-ISR-001` | [apps/web/src/app/privacy/markdown/route.ts:4](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/privacy/markdown/route.ts#L4) | Unsupported invocation expression |
| 59 | `NEXT-ISR-001` | [apps/web/src/app/projects/\[slug\]/markdown/route.ts:12](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/projects/%5Bslug%5D/markdown/route.ts#L12) | Unsupported invocation expression |
| 60 | `NEXT-ISR-001` | [apps/web/src/app/projects/markdown/route.ts:13](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/projects/markdown/route.ts#L13) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [apps/web/src/app/rankings/monthly/\[year\]/\[month\]/markdown/route.ts:6](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/rankings/monthly/%5Byear%5D/%5Bmonth%5D/markdown/route.ts#L6) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [apps/web/src/app/rankings/monthly/markdown/route.ts:6](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/rankings/monthly/markdown/route.ts#L6) | Unresolved invocation target |
| 63 | `NEXT-ISR-001` | [apps/web/src/app/tags/\[tag\]/markdown/route.ts:2](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/tags/%5Btag%5D/markdown/route.ts#L2) | Unresolved invocation target |
| 64 | `NEXT-ISR-001` | [apps/web/src/app/tags/markdown/route.ts:6](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/tags/markdown/route.ts#L6) | Unsupported invocation expression |
| 65 | `NEXT-LINK-001` | [apps/admin/src/components/header.tsx:49](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/components/header.tsx#L49) | Cannot verify next/link#default href, as |
| 66 | `NEXT-LINK-001` | [apps/web/src/app/projects/page.tsx:306](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/projects/page.tsx#L306) | Cannot verify next/link#default href, as |
| 67 | `NEXT-LINK-001` | [apps/web/src/app/projects/page.tsx:347](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/projects/page.tsx#L347) | Cannot verify next/link#default href, as |
| 68 | `NEXT-LINK-001` | [apps/web/src/app/projects/page.tsx:360](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/projects/page.tsx#L360) | Cannot verify next/link#default href, as |
| 69 | `NEXT-LINK-001` | [apps/web/src/app/rankings/monthly/\[year\]/\[month\]/page.tsx:167](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/rankings/monthly/%5Byear%5D/%5Bmonth%5D/page.tsx#L167) | Cannot verify next/link#default href, as |
| 70 | `NEXT-LINK-001` | [apps/web/src/components/core/pagination/pagination-controls.tsx:87](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/components/core/pagination/pagination-controls.tsx#L87) | Cannot verify next/link#default href, as |
| 71 | `NEXT-LINK-001` | [apps/web/src/components/header/desktop-nav.tsx:76](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/components/header/desktop-nav.tsx#L76) | Cannot verify next/link#default href, as |
| 72 | `NEXT-LINK-001` | [apps/web/src/components/header/desktop-nav.tsx:117](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/components/header/desktop-nav.tsx#L117) | Cannot verify next/link#default href, as |
| 73 | `NEXT-LINK-001` | [apps/web/src/components/header/mobile-nav.tsx:63](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/components/header/mobile-nav.tsx#L63) | Cannot verify next/link#default href, as |
| 74 | `NEXT-LINK-001` | [apps/web/src/components/project-list/trends-scope-picker.tsx:90](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/components/project-list/trends-scope-picker.tsx#L90) | Cannot verify next/link#default href, as |
| 75 | `NEXT-LINK-001` | [apps/web/src/components/project-list/trends-sort-order-picker.tsx:57](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/components/project-list/trends-sort-order-picker.tsx#L57) | Cannot verify next/link#default href, as |
| 76 | `NEXT-LINK-001` | [apps/web/src/components/tags/project-tag.tsx:28](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/components/tags/project-tag.tsx#L28) | Cannot verify next/link#default href, as |
| 77 | `NEXT-RENDER-001` | [apps/web/src/app/projects/\[slug\]/page.tsx:96](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/projects/%5Bslug%5D/page.tsx#L96) | Unresolved return for generateStaticParams |
| 78 | `NEXT-RENDER-001` | [apps/web/src/app/rankings/monthly/\[year\]/\[month\]/page.tsx:100](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/rankings/monthly/%5Byear%5D/%5Bmonth%5D/page.tsx#L100) | Unresolved return for generateStaticParams |
| 79 | `NEXT-REVALIDATE-001` | [apps/web/src/app/api/revalidate/route.ts:12](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/api/revalidate/route.ts#L12) | A condition decides whether next/cache#revalidateTag runs |
| 80 | `NEXT-RSC-001` | [apps/admin/src/app/(dashboard)/tags/\[slug\]/page.tsx:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/app/%28dashboard%29/tags/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 81 | `NEXT-RSC-001` | [apps/admin/src/app/(dashboard)/tags/page.tsx:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/app/%28dashboard%29/tags/page.tsx#L1) | Unresolved nested view calls |
| 82 | `NEXT-RSC-001` | [apps/admin/src/app/(dashboard)/tags/tree/page.tsx:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/app/%28dashboard%29/tags/tree/page.tsx#L1) | Unresolved nested view calls |
| 83 | `NEXT-RSC-001` | [apps/admin/src/app/layout.tsx:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 84 | `NEXT-RSC-001` | [apps/web/src/app/layout.tsx:1](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/web/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 85 | `REACT-018` | [apps/admin/src/lib/compose-refs.ts:58](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/lib/compose-refs.ts#L58) | Unresolved argument of react#useCallback |
| 86 | `TQ-TABLE-002` | [apps/admin/src/components/ui/client-data-table.tsx:101](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/components/ui/client-data-table.tsx#L101) | Cannot verify @tanstack/react-table#useTable features |
| 87 | `TQ-TABLE-002` | [apps/admin/src/hooks/use-data-table.ts:261](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/hooks/use-data-table.ts#L261) | Cannot verify @tanstack/react-table#useTable features |
| 88 | `TQ-TABLE-009` | [apps/admin/src/hooks/use-data-table.ts:261](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/hooks/use-data-table.ts#L261) | Cannot verify @tanstack/react-table#useTable getCoreRowModel, getFilteredRowModel, getSortedRowModel, getPaginationRowModel, getExpandedRowModel, getGroupedRowM |
| 89 | `TQ-TABLE-011` | [apps/admin/src/components/ui/client-data-table.tsx:101](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/components/ui/client-data-table.tsx#L101) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |
| 90 | `TQ-TABLE-011` | [apps/admin/src/hooks/use-data-table.ts:261](https://github.com/bestofjs/bestofjs/blob/3538eacbe02ae3ceaa773daca1fa63ce57da0e18/apps/admin/src/hooks/use-data-table.ts#L261) | Cannot verify @tanstack/react-table#useTable getRowId, getSubRows, getRowCanExpand, getIsRowExpanded |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.4.5 | 0 | 410 | 81 | 1,418 |
| `react` | 17.0.2, 19.2.8 | 0 | 235 | 1 | 22 |
| `zod` | 4.6.7 | 0 | 227 | 0 | 0 |
| `@testing-library/user-event` | 13.5.0 | 0 | 0 | 0 | 99 |
| `drizzle-orm` | 0.45.2 | 0 | 62 | 3 | 0 |
| `react-hook-form` | 7.66.0 | 0 | 36 | 0 | 0 |
| `@tanstack/react-table` | 8.21.3, 9.2.8 | 0 | 7 | 5 | 6 |
| `@testing-library/react` | 12.1.5 | 0 | 0 | 0 | 8 |
| `@vitejs/plugin-react` | 2.2.0 | 0 | 0 | 0 | 7 |
| `vitest` | 4.1.11 | 0 | 0 | 0 | 5 |
| `vite` | 6.4.6 | 0 | 0 | 0 | 3 |
| `date-fns` | 4.1.0 | 0 | 2 | 0 | 0 |
| `react-dom` | 17.0.2, 19.2.8 | 0 | 1 | 0 | 1 |
| `tailwindcss` | 3.4.15, 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **980** | **90** | **1,569** |

<details>
<summary>Results by rule (97 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 2 | 0 | 0 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 13 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 11 | 0 | 0 |
| [`DRIZZLE-006`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 1 | 2 | 0 |
| [`DRIZZLE-007`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 3 | 0 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 27 | 0 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 3 | 1 | 0 |
| [`DRIZZLE-025`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/query.ts#L65-L67) | 0 | 4 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 11 | 0 | 648 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 47 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 24 | 0 | 656 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 48 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 2 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 19 | 5 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 15 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 27 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 1 | 26 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 2 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 40 | 12 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 5 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 2 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 24 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 2 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 2 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 0 | 1 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 165 | 5 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 27 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 51 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 1 | 0 | 21 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 2 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 2 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 3 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 97 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 15 | 0 | 7 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 28 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 89 | 1 | 9 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 0 | 1 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 3 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 6 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 6 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 6 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 6 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 6 | 0 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 3 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 2 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 0 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 0 | 0 | 2 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 0 | 0 | 2 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 0 | 0 | 49 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 0 | 0 | 1 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 0 | 0 | 49 |
| [`TQ-TABLE-001`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L149-L167) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-002`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L105-L110) | 0 | 0 | 2 | 0 |
| [`TQ-TABLE-005`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L91-L104) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-006`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L65-L88) | 0 | 0 | 0 | 4 |
| [`TQ-TABLE-007`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/package.json#L35-L37) | 0 | 0 | 0 | 1 |
| [`TQ-TABLE-008`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/helpers/tableFeatures.ts#L46-L50) | 0 | 2 | 0 | 0 |
| [`TQ-TABLE-009`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/docs/framework/react/guide/migrating.md#L186-L202) | 0 | 1 | 1 | 0 |
| [`TQ-TABLE-011`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/table-core/src/core/rows/coreRowsFeature.types.ts#L111-L127) | 0 | 0 | 2 | 0 |
| [`TQ-TABLE-013`](https://github.com/TanStack/table/blob/95c4768496c07b45b1e65d8e33c3291ac66eae9b/packages/react-table/src/useTable.ts#L207) | 0 | 2 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 2 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 45 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 20 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 30 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 123 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `@testing-library/react` 12.1.5 (rules cover 16.x), `@testing-library/user-event` 13.5.0 (rules cover 14.x), `@vitejs/plugin-react` 2.2.0 (rules cover 6.x), `react` 17.0.2 (rules cover 19.x), `react-dom` 17.0.2 (rules cover 19.x), `tailwindcss` 3.4.15 (rules cover 4.x), `vite` 6.4.6 (rules cover 8.x), `vitest` 4.1.11 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 121 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@chakra-ui/react`, `@chakra-ui/theme-tools`, `@clack/prompts`, `@dnd-kit/core`, `@dnd-kit/modifiers`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@emotion/react`, `@emotion/styled`, `@headlessui/react`, `@hookform/resolvers`, `@neondatabase/serverless`, `@optique/core`, `@optique/discover`, `@optique/testing`, `@playwright/test`, `@swc/core`, `@swc/jest`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@tanstack/match-sorter-utils`, `@testing-library/jest-dom`, `@types/bun`, `@types/debug`, `@types/dompurify`, `@types/fs-extra`, `@types/jest`, `@types/luxon`, `@types/node`, `@types/numeral`, `@types/react`, `@types/react-dom`, `@types/react-router-dom`, `@types/testing-library__jest-dom`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vercel/analytics`, `autoprefixer`, `class-variance-authority`, `cleye`, `clsx`, `cmdk`, `consola`, `cross-env`, `dayjs`, `debug`, `dompurify`, `dotenv`, `dotenv-cli`, `drizzle-kit`, `emoji-regex`, `es-toolkit`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `eslint-plugin-testing-library`, `framer-motion`, `fs-extra`, `graphql-request`, `husky`, `is-absolute-url`, `jest`, `jest-preview`, `jest-watch-typeahead`, `lucide-react`, `luxon`, `mingo`, `motion`, `msw`, `nanoid`, `next-devtools-mcp`, `next-themes`, `node-fetch-cache`, `numeral`, `nuqs`, `octokit`, `p-map`, `p-throttle`, `p-timeout`, `package-json`, `postcss`, `postgres`, `prettier`, `pretty-bytes`, `pretty-ms`, `qs`, `qss`, `radix-ui`, `react-content-loader`, `react-day-picker`, `react-icons`, `react-router-dom`, `react-select`, `react-simple-animate`, `react-toggled`, `react-use`, `react-vertical-timeline-component`, `reselect`, `serve`, `shadcn`, `sharp`, `sonner`, `swr`, `tailwind-merge`, `tailwindcss-animate`, `tasuku`, `tiny-invariant`, `tsx`, `turbo`, `tw-animate-css`, `typescript`, `unfetch`, `unstated-next`, `use-debounce`, `vague-time`, `vite-plugin-checker`, `vite-plugin-html`, `vite-tsconfig-paths`, `whatwg-fetch`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bestofjs/bestofjs.git
cd bestofjs
git checkout 3538eacbe02ae3ceaa773daca1fa63ce57da0e18
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
