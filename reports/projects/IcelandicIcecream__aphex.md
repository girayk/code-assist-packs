# IcelandicIcecream/aphex

The scan reported 3 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [IcelandicIcecream/aphex](https://github.com/IcelandicIcecream/aphex) |
| Commit | [`3358035`](https://github.com/IcelandicIcecream/aphex/tree/3358035c1eb13d9ed29d59c7a00d4859a214ff8f) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 849 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,059 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 508 | The code follows the rule |
| Open | 77 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 471 | The rule does not concern this place or the installed version |
| **Total** | **1,059** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [IcelandicIcecream__aphex.csv](IcelandicIcecream__aphex.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `DRIZZLE-008`, 3 places

| | |
|---|---|
| Rule | `DRIZZLE-008` ([source](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513)) |
| Severity | Warning |
| Library | `drizzle-orm` 0.45.2 |
| Review | Not reviewed |

**Problem.** sql.raw() embeds the string verbatim, so interpolated values bypass parameter binding.

**Fix.** Use sql`...` with bound parameters or sql.placeholder() instead of interpolating values into sql.raw().

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 26 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 17 | Another function builds it. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| **Total** | **77** | |

The scan also recorded these project-wide gaps:

- Unsupported layout configuration
- No verified release binding for better-auth (missing lock evidence for better-auth)
- Cannot resolve configuration ([docs/aphex-docs/next.config.mjs:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/next.config.mjs#L1))

<details>
<summary>All 77 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DRIZZLE-005` | [packages/postgresql-adapter/src/filter-parser.ts:293](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/packages/postgresql-adapter/src/filter-parser.ts#L293) | Unresolved argument of drizzle-orm#sql.join |
| 2 | `DRIZZLE-005` | [packages/postgresql-adapter/src/filter-parser.ts:304](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/packages/postgresql-adapter/src/filter-parser.ts#L304) | Unresolved argument of drizzle-orm#sql.join |
| 3 | `DRIZZLE-005` | [packages/sqlite-adapter/src/filter-parser.ts:280](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/packages/sqlite-adapter/src/filter-parser.ts#L280) | Unresolved argument of drizzle-orm#sql.join |
| 4 | `DRIZZLE-005` | [packages/sqlite-adapter/src/filter-parser.ts:291](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/packages/sqlite-adapter/src/filter-parser.ts#L291) | Unresolved argument of drizzle-orm#sql.join |
| 5 | `DRIZZLE-008` | [apps/studio/scripts/debug-hierarchy.ts:119](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/apps/studio/scripts/debug-hierarchy.ts#L119) | Unresolved argument of drizzle-orm#sql.raw |
| 6 | `DRIZZLE-014` | [apps/studio/scripts/backfill-refs.ts:111](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/apps/studio/scripts/backfill-refs.ts#L111) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 7 | `DRIZZLE-015` | [apps/studio/scripts/debug-hierarchy.ts:118](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/apps/studio/scripts/debug-hierarchy.ts#L118) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 8 | `DRIZZLE-018` | [apps/studio/scripts/seed-versions.ts:287](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/apps/studio/scripts/seed-versions.ts#L287) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 9 | `DRIZZLE-018` | [apps/studio/scripts/seed-versions.ts:313](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/apps/studio/scripts/seed-versions.ts#L313) | Unresolved argument of drizzle-orm/postgres-js#drizzle |
| 10 | `NEXT-APP-001` | [docs/aphex-docs/src/app/(docs)/\[\[...slug\]\]/page.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [docs/aphex-docs/src/app/api/chat/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/api/chat/route.ts#L1) | - |
| 12 | `NEXT-APP-001` | [docs/aphex-docs/src/app/api/search/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/api/search/route.ts#L1) | - |
| 13 | `NEXT-APP-001` | [docs/aphex-docs/src/app/llms-full.txt/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms-full.txt/route.ts#L1) | - |
| 14 | `NEXT-APP-001` | [docs/aphex-docs/src/app/llms.mdx/\[...slug\]/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms.mdx/%5B...slug%5D/route.ts#L1) | - |
| 15 | `NEXT-APP-001` | [docs/aphex-docs/src/app/llms.txt/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms.txt/route.ts#L1) | - |
| 16 | `NEXT-APP-001` | [docs/aphex-docs/src/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/og/docs/%5B...slug%5D/route.tsx#L1) | - |
| 17 | `NEXT-CONFIG-001` | [docs/aphex-docs/next.config.mjs:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 18 | `NEXT-CONFIG-002` | [docs/aphex-docs/next.config.mjs:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/next.config.mjs#L1) | Unresolved configuration field distDir |
| 19 | `NEXT-CONFIG-003` | [docs/aphex-docs/next.config.mjs:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/next.config.mjs#L1) | Unresolved configuration field basePath |
| 20 | `NEXT-EXPORT-001` | [docs/aphex-docs/next.config.mjs:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/next.config.mjs#L1) | Unresolved configuration combination |
| 21 | `NEXT-FETCH-001` | [docs/aphex-docs/src/app/(docs)/\[\[...slug\]\]/page.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [docs/aphex-docs/src/app/(docs)/layout.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/%28docs%29/layout.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [docs/aphex-docs/src/app/layout.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/layout.tsx#L1) | - |
| 24 | `NEXT-HANDLER-001` | [docs/aphex-docs/src/app/api/chat/route.ts:71](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/api/chat/route.ts#L71) | Unresolved result flow for POST |
| 25 | `NEXT-HANDLER-001` | [docs/aphex-docs/src/app/api/search/route.ts:4](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/api/search/route.ts#L4) | Unresolved entry GET |
| 26 | `NEXT-HANDLER-001` | [docs/aphex-docs/src/app/llms-full.txt/route.ts:5](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms-full.txt/route.ts#L5) | Unresolved result flow for GET |
| 27 | `NEXT-HANDLER-001` | [docs/aphex-docs/src/app/llms.mdx/\[...slug\]/route.ts:5](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms.mdx/%5B...slug%5D/route.ts#L5) | Unresolved result flow for GET |
| 28 | `NEXT-HANDLER-001` | [docs/aphex-docs/src/app/llms.txt/route.ts:5](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms.txt/route.ts#L5) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [docs/aphex-docs/src/app/og/docs/\[...slug\]/route.tsx:25](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/og/docs/%5B...slug%5D/route.tsx#L25) | Unresolved result flow for GET |
| 30 | `NEXT-ISR-001` | [docs/aphex-docs/src/app/api/chat/route.ts:71](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/api/chat/route.ts#L71) | Unresolved invocation target |
| 31 | `NEXT-ISR-001` | [docs/aphex-docs/src/app/api/search/route.ts:4](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/api/search/route.ts#L4) | Unresolved entry GET |
| 32 | `NEXT-ISR-001` | [docs/aphex-docs/src/app/llms-full.txt/route.ts:5](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms-full.txt/route.ts#L5) | Unresolved invocation target |
| 33 | `NEXT-ISR-001` | [docs/aphex-docs/src/app/llms.mdx/\[...slug\]/route.ts:5](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms.mdx/%5B...slug%5D/route.ts#L5) | Unresolved invocation target |
| 34 | `NEXT-ISR-001` | [docs/aphex-docs/src/app/llms.txt/route.ts:5](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms.txt/route.ts#L5) | Unsupported invocation path |
| 35 | `NEXT-ISR-001` | [docs/aphex-docs/src/app/og/docs/\[...slug\]/route.tsx:25](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/og/docs/%5B...slug%5D/route.tsx#L25) | Unresolved invocation target |
| 36 | `NEXT-LAYOUT-001` | [docs/aphex-docs/src/app/layout.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/layout.tsx#L1) | - |
| 37 | `NEXT-LOCALE-001` | [docs/aphex-docs/next.config.mjs:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/next.config.mjs#L1) | Unresolved configuration combination |
| 38 | `NEXT-META-001` | [docs/aphex-docs/src/app/(docs)/\[\[...slug\]\]/page.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 39 | `NEXT-META-001` | [docs/aphex-docs/src/app/(docs)/layout.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/%28docs%29/layout.tsx#L1) | - |
| 40 | `NEXT-META-001` | [docs/aphex-docs/src/app/layout.tsx:15](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/layout.tsx#L15) | - |
| 41 | `NEXT-RENDER-001` | [docs/aphex-docs/src/app/(docs)/\[\[...slug\]\]/page.tsx:74](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L74) | Unresolved return for generateStaticParams |
| 42 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/(docs)/\[\[...slug\]\]/page.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 43 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/(docs)/layout.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/%28docs%29/layout.tsx#L1) | Unresolved nested view calls |
| 44 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/api/chat/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/api/chat/route.ts#L1) | - |
| 45 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/api/search/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/api/search/route.ts#L1) | - |
| 46 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/layout.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/layout.tsx#L1) | - |
| 47 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/llms-full.txt/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms-full.txt/route.ts#L1) | - |
| 48 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/llms.mdx/\[...slug\]/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms.mdx/%5B...slug%5D/route.ts#L1) | - |
| 49 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/llms.txt/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms.txt/route.ts#L1) | - |
| 50 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/og/docs/%5B...slug%5D/route.tsx#L1) | - |
| 51 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/robots.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/robots.ts#L1) | - |
| 52 | `NEXT-RSC-001` | [docs/aphex-docs/src/app/sitemap.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/sitemap.ts#L1) | - |
| 53 | `NEXT-RSC-001` | [docs/aphex-docs/src/components/source-link.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/components/source-link.tsx#L1) | - |
| 54 | `NEXT-RSC-001` | [docs/aphex-docs/src/lib/cn.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/lib/cn.ts#L1) | - |
| 55 | `NEXT-RSC-001` | [docs/aphex-docs/src/lib/layout.shared.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/lib/layout.shared.tsx#L1) | - |
| 56 | `NEXT-RSC-001` | [docs/aphex-docs/src/lib/source.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/lib/source.ts#L1) | - |
| 57 | `NEXT-RSC-001` | [docs/aphex-docs/src/mdx-components.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/mdx-components.tsx#L1) | - |
| 58 | `NEXT-RUNTIME-002` | [docs/aphex-docs/src/app/(docs)/\[\[...slug\]\]/page.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/%28docs%29/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved file contract |
| 59 | `NEXT-RUNTIME-002` | [docs/aphex-docs/src/app/(docs)/layout.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/%28docs%29/layout.tsx#L1) | Unresolved file contract |
| 60 | `NEXT-RUNTIME-002` | [docs/aphex-docs/src/app/api/chat/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/api/chat/route.ts#L1) | Unresolved file contract |
| 61 | `NEXT-RUNTIME-002` | [docs/aphex-docs/src/app/api/search/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/api/search/route.ts#L1) | Unresolved file contract |
| 62 | `NEXT-RUNTIME-002` | [docs/aphex-docs/src/app/layout.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/layout.tsx#L1) | Unresolved file contract |
| 63 | `NEXT-RUNTIME-002` | [docs/aphex-docs/src/app/llms-full.txt/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms-full.txt/route.ts#L1) | Unresolved file contract |
| 64 | `NEXT-RUNTIME-002` | [docs/aphex-docs/src/app/llms.mdx/\[...slug\]/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms.mdx/%5B...slug%5D/route.ts#L1) | Unresolved file contract |
| 65 | `NEXT-RUNTIME-002` | [docs/aphex-docs/src/app/llms.txt/route.ts:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/llms.txt/route.ts#L1) | Unresolved file contract |
| 66 | `NEXT-RUNTIME-002` | [docs/aphex-docs/src/app/og/docs/\[...slug\]/route.tsx:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/app/og/docs/%5B...slug%5D/route.tsx#L1) | Unresolved file contract |
| 67 | `NEXT-TARGET-001` | [docs/aphex-docs/next.config.mjs:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/next.config.mjs#L1) | Unresolved configuration field target |
| 68 | `NEXT-WORKSPACE-001` | [docs/aphex-docs/next.config.mjs:1](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 69 | `REACT-017` | [docs/aphex-docs/src/components/ai/search.tsx:319](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/components/ai/search.tsx#L319) | Unresolved argument of react#useMemo |
| 70 | `REACT-018` | [docs/aphex-docs/src/components/ai/search.tsx:319](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/docs/aphex-docs/src/components/ai/search.tsx#L319) | Unresolved argument of react#useMemo |
| 71 | `RESEND-004` | [packages/resend-adapter/src/index.ts:21](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/packages/resend-adapter/src/index.ts#L21) | Unresolved argument of resend#Resend |
| 72 | `RESEND-005` | [packages/resend-adapter/src/index.ts:39](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/packages/resend-adapter/src/index.ts#L39) | Cannot verify resend#Resend idempotencyKey |
| 73 | `SVELTE-006` | [packages/cms-core/src/lib/components/admin/fields/richtext/svelte-inline-node-view.ts:20](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/packages/cms-core/src/lib/components/admin/fields/richtext/svelte-inline-node-view.ts#L20) | Cannot verify svelte#mount target, anchor, renderer |
| 74 | `SVELTE-006` | [packages/cms-core/src/lib/components/admin/fields/richtext/svelte-node-view.ts:44](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/packages/cms-core/src/lib/components/admin/fields/richtext/svelte-node-view.ts#L44) | Cannot verify svelte#mount target, anchor, renderer |
| 75 | `VITE-007` | [apps/studio/vite.config.ts:25](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/apps/studio/vite.config.ts#L25) | Unresolved argument of vite#loadEnv |
| 76 | `VITE-007` | [templates/base/vite.config.ts:43](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/templates/base/vite.config.ts#L43) | Unresolved argument of vite#loadEnv |
| 77 | `VITE-007` | [templates/website/vite.config.ts:37](https://github.com/IcelandicIcecream/aphex/blob/3358035c1eb13d9ed29d59c7a00d4859a214ff8f/templates/website/vite.config.ts#L37) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.4.3 | 0 | 398 | 0 | 0 |
| `@sveltejs/kit` | 2.70.2 | 0 | 0 | 0 | 227 |
| `next` | 16.2.12 | 0 | 1 | 59 | 103 |
| `drizzle-orm` | 0.45.2 | 3 | 73 | 9 | 0 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 64 |
| `graphql` | 16.12.0 | 0 | 0 | 0 | 56 |
| `vite` | 8.1.5 | 0 | 17 | 3 | 0 |
| `react` | 19.2.0 | 0 | 13 | 2 | 0 |
| `svelte` | 5.55.5 | 0 | 6 | 2 | 0 |
| `nodemailer` | 9.0.3 | 0 | 0 | 0 | 7 |
| `resend` | 6.9.2 | 0 | 0 | 2 | 2 |
| `ai` | 6.0.168 | 0 | 0 | 0 | 3 |
| `openai` | 6.48.0 | 0 | 0 | 0 | 3 |
| `@anthropic-ai/sdk` | 0.113.0 | 0 | 0 | 0 | 2 |
| `hono` | 4.12.34 | 0 | 0 | 0 | 2 |
| `kysely` | 0.28.17 | 0 | 0 | 0 | 2 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **508** | **77** | **471** |

<details>
<summary>Results by rule (84 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 0 | 0 | 1 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 0 | 0 | 1 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 1 |
| [`DRIZZLE-001`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/table.ts#L96-L106) | 0 | 26 | 0 | 0 |
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 26 | 0 | 0 |
| [`DRIZZLE-005`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L528-L537) | 0 | 0 | 4 | 0 |
| [`DRIZZLE-008`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sql/sql.ts#L508-L513) | 3 | 5 | 1 | 0 |
| [`DRIZZLE-012`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/query-promise.ts#L27-L34) | 0 | 15 | 0 | 0 |
| [`DRIZZLE-014`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/utils.ts#L115-L132) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-015`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/db.ts#L636-L641) | 0 | 0 | 1 | 0 |
| [`DRIZZLE-018`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/query-builders/insert.ts#L84-L90) | 0 | 0 | 2 | 0 |
| [`DRIZZLE-019`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/pg-core/dialect.ts#L140-L149) | 0 | 1 | 0 | 0 |
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-014`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L161-L175) | 0 | 0 | 0 | 27 |
| [`GRAPHQL-015`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/error/GraphQLError.ts#L49-L56) | 0 | 0 | 0 | 27 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 2 |
| [`KYSELY-001`](https://github.com/kysely-org/kysely/blob/8ac6765dd59d7d962c7e62bb7aefbc670df3ded4/package.json#L27-L29) | 0 | 0 | 0 | 2 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 44 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 7 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 44 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 3 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 6 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 3 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 16 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 9 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NODEMAILER-002`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/src/nodemailer.ts#L104-L111) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-003`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L140-L149) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-004`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/ses-transport/index.ts#L103-L117) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-007`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L133) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-008`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/nodemailer.ts#L132-L152) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-009`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L679-L691) | 0 | 0 | 0 | 1 |
| [`NODEMAILER-010`](https://github.com/nodemailer/nodemailer/blob/e79e2b9801bc99cd5e875f4703b4381d920559b1/src/smtp-connection/index.ts#L869-L876) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 1 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 1 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 1 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 0 | 0 | 1 |
| [`RESEND-003`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/batch/batch.ts#L15-L55) | 0 | 0 | 0 | 1 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 0 | 1 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 2 | 0 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 2 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 4 | 0 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 0 | 0 | 2 |
| [`SVELTEKIT-002`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L83-L86) | 0 | 0 | 0 | 24 |
| [`SVELTEKIT-003`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L129-L132) | 0 | 0 | 0 | 38 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 17 |
| [`SVELTEKIT-009`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/env/static/private.js#L1-L7) | 0 | 0 | 0 | 23 |
| [`SVELTEKIT-010`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/exports/index.js#L153-L186) | 0 | 0 | 0 | 121 |
| [`SVELTEKIT-013`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2642-L2644) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-014`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/client/client.js#L2637-L2667) | 0 | 0 | 0 | 1 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 9 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 6 | 3 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 59 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 3 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 2 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 16 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 105 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 19 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 18 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 233 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.113.0 (rules cover 1.x), `@sveltejs/kit` 2.70.2 (rules cover 3.x), `ai` 6.0.168 (rules cover 7.x), `graphql` 16.12.0 (rules cover 17.x), `hono` 4.12.34 (rules cover 5.x), `kysely` 0.28.17 (rules cover 0.x), `nodemailer` 9.0.3 (rules cover 10.x), `openai` 6.48.0 (rules cover 7.x), `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `better-auth`, so their rules did not run.
- **No rule pack.** 101 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/openai`, `@ai-sdk/react`, `@better-auth/api-key`, `@better-auth/drizzle-adapter`, `@changesets/changelog-github`, `@changesets/cli`, `@clack/prompts`, `@dnd-kit/helpers`, `@dnd-kit/svelte`, `@electric-sql/pglite`, `@envelop/graphql-jit`, `@eslint/compat`, `@eslint/eslintrc`, `@eslint/js`, `@graphql-yoga/render-graphiql`, `@hono/mcp`, `@hono/zod-validator`, `@internationalized/date`, `@libsql/client`, `@lucide/svelte`, `@modelcontextprotocol/sdk`, `@portabletext/svelte`, `@radix-ui/react-presence`, `@shikijs/core`, `@shikijs/engine-javascript`, `@shikijs/langs`, `@shikijs/themes`, `@sveltejs/adapter-auto`, `@sveltejs/adapter-node`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/postcss`, `@tailwindcss/vite`, `@tiptap/core`, `@tiptap/extension-link`, `@tiptap/extension-underline`, `@tiptap/pm`, `@tiptap/starter-kit`, `@types/hast`, `@types/mdx`, `@types/node`, `@types/nodemailer`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@vercel/stega`, `@vitest/ui`, `better-svelte-email`, `bits-ui`, `cac`, `class-variance-authority`, `clsx`, `dayjs`, `dompurify`, `dotenv`, `drizzle-kit`, `esbuild`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-svelte`, `flexsearch`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui`, `giget`, `globals`, `graphql-yoga`, `hast-util-to-jsx-runtime`, `husky`, `lint-staged`, `lucide-react`, `marked`, `mdsvex`, `mode-watcher`, `ollama`, `picocolors`, `postcss`, `postgres`, `prettier`, `prettier-plugin-svelte`, `prettier-plugin-tailwindcss`, `qrcode`, `remark`, `remark-gfm`, `remark-rehype`, `s3mini`, `sharp`, `svelte-check`, `svelte-sonner`, `tailwind-merge`, `tailwind-variants`, `tsup`, `tsx`, `turbo`, `tw-animate-css`, `typescript`, `typescript-eslint`, `undici`, `unist-util-visit`, `yaml`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/IcelandicIcecream/aphex.git
cd aphex
git checkout 3358035c1eb13d9ed29d59c7a00d4859a214ff8f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
