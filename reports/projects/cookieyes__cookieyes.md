# cookieyes/cookieyes

The scan reported no problems. 242 of the 3,700 checks stayed open.

| | |
|---|---|
| Project | [cookieyes/cookieyes](https://github.com/cookieyes/cookieyes), "CookieYes Consent SDK — open-source, developer-first cookie consent for the web (Turborepo + pnpm workspaces)" |
| Commit | [`201dbae`](https://github.com/cookieyes/cookieyes/tree/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,113 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 3,700 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,608 | The code follows the rule |
| Open | 242 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,850 | The rule does not concern this place or the installed version |
| **Total** | **3,700** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [cookieyes__cookieyes.csv.gz](cookieyes__cookieyes.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 113 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 53 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 24 | For example, a function builds the configuration. |
| An export or result cannot be read | 17 | Another function builds it. |
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| The call cannot be followed | 14 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 6 | It comes from other components or from a condition. |
| **Total** | **242** | |

The scan also recorded these project-wide gaps:

- No verified release binding for react (missing lock evidence for react)
- No verified release binding for react-dom (missing lock evidence for react-dom)
- No verified release binding for vite (missing lock evidence for vite)
- No verified release binding for next (missing lock evidence for next)
- No verified release binding for vitest (missing lock evidence for vitest)
- No verified release binding for svelte (missing lock evidence for svelte)
- No verified release binding for vue (missing lock evidence for vue)
- No verified release binding for astro (missing lock evidence for astro)
- No verified release binding for nuxt (missing lock evidence for nuxt)
- No verified release binding for @sveltejs/kit (missing lock evidence for @sveltejs/kit)
- and 5 more

<details>
<summary>All 242 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-APP-001` | [apps/web/src/app/.well-known/agent-skills/\[skill\]/SKILL.md/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/agent-skills/%5Bskill%5D/SKILL.md/route.ts#L1) | - |
| 2 | `NEXT-APP-001` | [apps/web/src/app/.well-known/agent-skills/index.json/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/agent-skills/index.json/route.ts#L1) | - |
| 3 | `NEXT-APP-001` | [apps/web/src/app/.well-known/ai-catalog.json/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/ai-catalog.json/route.ts#L1) | - |
| 4 | `NEXT-APP-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L1) | - |
| 5 | `NEXT-APP-001` | [apps/web/src/app/api/csp-report/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/csp-report/route.ts#L1) | - |
| 6 | `NEXT-APP-001` | [apps/web/src/app/api/md/\[\[...slug\]\]/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/md/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 7 | `NEXT-APP-001` | [apps/web/src/app/api/page-md/\[page\]/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/page-md/%5Bpage%5D/route.ts#L1) | - |
| 8 | `NEXT-APP-001` | [apps/web/src/app/api/search/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/search/route.ts#L1) | - |
| 9 | `NEXT-APP-001` | [apps/web/src/app/asset-404/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/asset-404/route.ts#L1) | - |
| 10 | `NEXT-APP-001` | [apps/web/src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 11 | `NEXT-APP-001` | [apps/web/src/app/llms.txt/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/llms.txt/route.ts#L1) | - |
| 12 | `NEXT-APP-001` | [apps/web/src/app/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/page.tsx#L1) | - |
| 13 | `NEXT-APP-001` | [apps/web/src/app/playground/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/page.tsx#L1) | - |
| 14 | `NEXT-APP-001` | [apps/web/src/app/playground/preview/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/preview/page.tsx#L1) | - |
| 15 | `NEXT-APP-001` | [apps/web/src/app/robots.txt/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/robots.txt/route.ts#L1) | - |
| 16 | `NEXT-CONFIG-001` | [apps/web/next.config.mjs:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 17 | `NEXT-CONFIG-002` | [apps/web/next.config.mjs:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/next.config.mjs#L1) | Unresolved configuration field distDir |
| 18 | `NEXT-CONFIG-003` | [apps/web/next.config.mjs:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/next.config.mjs#L1) | Unresolved configuration field basePath |
| 19 | `NEXT-EXPORT-001` | [apps/web/next.config.mjs:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/next.config.mjs#L1) | Unresolved configuration combination |
| 20 | `NEXT-FETCH-001` | [apps/web/src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 21 | `NEXT-FETCH-001` | [apps/web/src/app/docs/layout.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 22 | `NEXT-FETCH-001` | [apps/web/src/app/layout.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 23 | `NEXT-FETCH-001` | [apps/web/src/app/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/page.tsx#L1) | - |
| 24 | `NEXT-FETCH-001` | [apps/web/src/app/playground/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/page.tsx#L1) | - |
| 25 | `NEXT-FETCH-001` | [apps/web/src/app/playground/preview/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/preview/page.tsx#L1) | - |
| 26 | `NEXT-GROUP-001` | [apps/web/src/app/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/page.tsx#L1) | - |
| 27 | `NEXT-GROUP-001` | [apps/web/src/app/playground/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/page.tsx#L1) | - |
| 28 | `NEXT-GROUP-001` | [apps/web/src/app/playground/preview/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/preview/page.tsx#L1) | - |
| 29 | `NEXT-HANDLER-001` | [apps/web/src/app/.well-known/agent-skills/\[skill\]/SKILL.md/route.ts:4](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/agent-skills/%5Bskill%5D/SKILL.md/route.ts#L4) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [apps/web/src/app/.well-known/agent-skills/index.json/route.ts:6](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/agent-skills/index.json/route.ts#L6) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [apps/web/src/app/.well-known/ai-catalog.json/route.ts:9](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/ai-catalog.json/route.ts#L9) | Unresolved result flow for GET |
| 32 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L12) | Unresolved result for DELETE |
| 33 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L12) | Unresolved result for GET |
| 34 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L12) | Unresolved result for HEAD |
| 35 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L12) | Unresolved result for OPTIONS |
| 36 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L12) | Unresolved result for PATCH |
| 37 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L12) | Unresolved result for POST |
| 38 | `NEXT-HANDLER-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L12) | Unresolved result for PUT |
| 39 | `NEXT-HANDLER-001` | [apps/web/src/app/api/csp-report/route.ts:74](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/csp-report/route.ts#L74) | Unresolved result flow for POST |
| 40 | `NEXT-HANDLER-001` | [apps/web/src/app/api/md/\[\[...slug\]\]/route.ts:93](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/md/%5B%5B...slug%5D%5D/route.ts#L93) | Unresolved result flow for GET |
| 41 | `NEXT-HANDLER-001` | [apps/web/src/app/api/page-md/\[page\]/route.ts:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/page-md/%5Bpage%5D/route.ts#L12) | Unresolved result flow for GET |
| 42 | `NEXT-HANDLER-001` | [apps/web/src/app/api/search/route.ts:11](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/search/route.ts#L11) | Unresolved entry GET |
| 43 | `NEXT-HANDLER-001` | [apps/web/src/app/asset-404/route.ts:11](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/asset-404/route.ts#L11) | - |
| 44 | `NEXT-HANDLER-001` | [apps/web/src/app/llms.txt/route.ts:24](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/llms.txt/route.ts#L24) | Unresolved result flow for GET |
| 45 | `NEXT-HANDLER-001` | [apps/web/src/app/robots.txt/route.ts:52](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/robots.txt/route.ts#L52) | - |
| 46 | `NEXT-ISR-001` | [apps/web/src/app/.well-known/agent-skills/\[skill\]/SKILL.md/route.ts:4](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/agent-skills/%5Bskill%5D/SKILL.md/route.ts#L4) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [apps/web/src/app/.well-known/agent-skills/index.json/route.ts:6](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/agent-skills/index.json/route.ts#L6) | Unsupported invocation expression |
| 48 | `NEXT-ISR-001` | [apps/web/src/app/.well-known/ai-catalog.json/route.ts:9](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/ai-catalog.json/route.ts#L9) | Unsupported invocation expression |
| 49 | `NEXT-ISR-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:15](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L15) | Unresolved invocation target |
| 50 | `NEXT-ISR-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:16](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L16) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:17](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L17) | Unresolved invocation target |
| 52 | `NEXT-ISR-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:18](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L18) | Unresolved invocation target |
| 53 | `NEXT-ISR-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:19](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L19) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:20](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L20) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:21](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L21) | Unresolved invocation target |
| 56 | `NEXT-ISR-001` | [apps/web/src/app/api/csp-report/route.ts:74](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/csp-report/route.ts#L74) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [apps/web/src/app/api/md/\[\[...slug\]\]/route.ts:93](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/md/%5B%5B...slug%5D%5D/route.ts#L93) | Unsupported invocation expression |
| 58 | `NEXT-ISR-001` | [apps/web/src/app/api/page-md/\[page\]/route.ts:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/page-md/%5Bpage%5D/route.ts#L12) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [apps/web/src/app/api/search/route.ts:11](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/search/route.ts#L11) | Unresolved entry GET |
| 60 | `NEXT-ISR-001` | [apps/web/src/app/asset-404/route.ts:10](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/asset-404/route.ts#L10) | - |
| 61 | `NEXT-ISR-001` | [apps/web/src/app/llms.txt/route.ts:24](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/llms.txt/route.ts#L24) | Unsupported invocation path |
| 62 | `NEXT-ISR-001` | [apps/web/src/app/robots.txt/route.ts:51](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/robots.txt/route.ts#L51) | - |
| 63 | `NEXT-LAYOUT-001` | [apps/web/src/app/layout.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/layout.tsx#L1) | - |
| 64 | `NEXT-LINK-001` | [apps/web/src/app/docs/\[\[...slug\]\]/page.tsx:239](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L239) | Cannot verify next/link#default href, as |
| 65 | `NEXT-LINK-001` | [apps/web/src/components/AnnouncementBar.tsx:140](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/AnnouncementBar.tsx#L140) | Cannot verify next/link#default href, as |
| 66 | `NEXT-LINK-001` | [apps/web/src/components/docs/PmSplit.tsx:339](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/PmSplit.tsx#L339) | Cannot verify next/link#default href, as |
| 67 | `NEXT-LOCALE-001` | [apps/web/next.config.mjs:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/next.config.mjs#L1) | Unresolved configuration combination |
| 68 | `NEXT-META-001` | [apps/web/src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 69 | `NEXT-META-001` | [apps/web/src/app/docs/layout.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/layout.tsx#L1) | - |
| 70 | `NEXT-META-001` | [apps/web/src/app/layout.tsx:52](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/layout.tsx#L52) | - |
| 71 | `NEXT-META-001` | [apps/web/src/app/page.tsx:22](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/page.tsx#L22) | - |
| 72 | `NEXT-META-001` | [apps/web/src/app/playground/page.tsx:19](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/page.tsx#L19) | - |
| 73 | `NEXT-META-001` | [apps/web/src/app/playground/preview/page.tsx:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/preview/page.tsx#L12) | - |
| 74 | `NEXT-PROXY-001` | [apps/web/src/proxy.ts:18](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/proxy.ts#L18) | - |
| 75 | `NEXT-PROXY-002` | [apps/web/src/proxy.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/proxy.ts#L1) | - |
| 76 | `NEXT-RENDER-001` | [apps/web/src/app/docs/\[\[...slug\]\]/page.tsx:366](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L366) | Unresolved return for generateStaticParams |
| 77 | `NEXT-RSC-001` | [apps/web/src/app/.well-known/agent-skills/\[skill\]/SKILL.md/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/agent-skills/%5Bskill%5D/SKILL.md/route.ts#L1) | - |
| 78 | `NEXT-RSC-001` | [apps/web/src/app/.well-known/agent-skills/index.json/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/agent-skills/index.json/route.ts#L1) | - |
| 79 | `NEXT-RSC-001` | [apps/web/src/app/.well-known/ai-catalog.json/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/ai-catalog.json/route.ts#L1) | - |
| 80 | `NEXT-RSC-001` | [apps/web/src/app/MobileMenuGitHub.tsx:3](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/MobileMenuGitHub.tsx#L3) | - |
| 81 | `NEXT-RSC-001` | [apps/web/src/app/SkipLink.tsx:2](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/SkipLink.tsx#L2) | - |
| 82 | `NEXT-RSC-001` | [apps/web/src/app/api/\[...unmatched\]/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L1) | - |
| 83 | `NEXT-RSC-001` | [apps/web/src/app/api/csp-report/route.ts:13](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/csp-report/route.ts#L13) | - |
| 84 | `NEXT-RSC-001` | [apps/web/src/app/api/md/\[\[...slug\]\]/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/md/%5B%5B...slug%5D%5D/route.ts#L1) | - |
| 85 | `NEXT-RSC-001` | [apps/web/src/app/api/page-md/\[page\]/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/page-md/%5Bpage%5D/route.ts#L1) | - |
| 86 | `NEXT-RSC-001` | [apps/web/src/app/api/search/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/search/route.ts#L1) | - |
| 87 | `NEXT-RSC-001` | [apps/web/src/app/asset-404/route.ts:10](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/asset-404/route.ts#L10) | - |
| 88 | `NEXT-RSC-001` | [apps/web/src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 89 | `NEXT-RSC-001` | [apps/web/src/app/docs/layout.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 90 | `NEXT-RSC-001` | [apps/web/src/app/layout.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 91 | `NEXT-RSC-001` | [apps/web/src/app/llms.txt/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/llms.txt/route.ts#L1) | - |
| 92 | `NEXT-RSC-001` | [apps/web/src/app/manifest.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/manifest.ts#L1) | - |
| 93 | `NEXT-RSC-001` | [apps/web/src/app/not-found.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/not-found.tsx#L1) | - |
| 94 | `NEXT-RSC-001` | [apps/web/src/app/opengraph-image.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/opengraph-image.tsx#L1) | - |
| 95 | `NEXT-RSC-001` | [apps/web/src/app/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/page.tsx#L1) | - |
| 96 | `NEXT-RSC-001` | [apps/web/src/app/playground/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/page.tsx#L1) | - |
| 97 | `NEXT-RSC-001` | [apps/web/src/app/playground/preview/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/preview/page.tsx#L1) | - |
| 98 | `NEXT-RSC-001` | [apps/web/src/app/robots.txt/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/robots.txt/route.ts#L1) | - |
| 99 | `NEXT-RSC-001` | [apps/web/src/app/sections/BuiltToLast.tsx:8](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/BuiltToLast.tsx#L8) | - |
| 100 | `NEXT-RSC-001` | [apps/web/src/app/sections/FrameworksMenu.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/FrameworksMenu.tsx#L1) | - |
| 101 | `NEXT-RSC-001` | [apps/web/src/app/sections/GitHubStars.tsx:3](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/GitHubStars.tsx#L3) | - |
| 102 | `NEXT-RSC-001` | [apps/web/src/app/sections/GridFrame.tsx:5](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/GridFrame.tsx#L5) | - |
| 103 | `NEXT-RSC-001` | [apps/web/src/app/sections/Hero.tsx:3](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/Hero.tsx#L3) | - |
| 104 | `NEXT-RSC-001` | [apps/web/src/app/sections/IntegrationsMenu.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/IntegrationsMenu.tsx#L1) | - |
| 105 | `NEXT-RSC-001` | [apps/web/src/app/sections/OwnTheRecord.tsx:9](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/OwnTheRecord.tsx#L9) | - |
| 106 | `NEXT-RSC-001` | [apps/web/src/app/sections/Performance.tsx:8](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/Performance.tsx#L8) | - |
| 107 | `NEXT-RSC-001` | [apps/web/src/app/sections/SiteFooter.tsx:3](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/SiteFooter.tsx#L3) | - |
| 108 | `NEXT-RSC-001` | [apps/web/src/app/sections/SiteNav.tsx:7](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/SiteNav.tsx#L7) | - |
| 109 | `NEXT-RSC-001` | [apps/web/src/app/sections/StartWithInstall.tsx:3](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/StartWithInstall.tsx#L3) | - |
| 110 | `NEXT-RSC-001` | [apps/web/src/app/sections/WhatItDoes.tsx:4](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/WhatItDoes.tsx#L4) | - |
| 111 | `NEXT-RSC-001` | [apps/web/src/app/sections/WorksWithYourStack.tsx:5](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/WorksWithYourStack.tsx#L5) | - |
| 112 | `NEXT-RSC-001` | [apps/web/src/app/sections/faq-items.ts:6](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sections/faq-items.ts#L6) | - |
| 113 | `NEXT-RSC-001` | [apps/web/src/app/sitemap.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/sitemap.ts#L1) | - |
| 114 | `NEXT-RSC-001` | [apps/web/src/components/Announcement.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/Announcement.tsx#L1) | - |
| 115 | `NEXT-RSC-001` | [apps/web/src/components/JsonLd.tsx:7](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/JsonLd.tsx#L7) | - |
| 116 | `NEXT-RSC-001` | [apps/web/src/components/Wordmark.tsx:14](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/Wordmark.tsx#L14) | - |
| 117 | `NEXT-RSC-001` | [apps/web/src/components/docs/ArchDiagram.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/ArchDiagram.tsx#L1) | - |
| 118 | `NEXT-RSC-001` | [apps/web/src/components/docs/BackendReference.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/BackendReference.tsx#L1) | - |
| 119 | `NEXT-RSC-001` | [apps/web/src/components/docs/CompareTable.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/CompareTable.tsx#L1) | - |
| 120 | `NEXT-RSC-001` | [apps/web/src/components/docs/ComponentPropsTable.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/ComponentPropsTable.tsx#L1) | - |
| 121 | `NEXT-RSC-001` | [apps/web/src/components/docs/ConfigNestedTable.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/ConfigNestedTable.tsx#L1) | - |
| 122 | `NEXT-RSC-001` | [apps/web/src/components/docs/ConfigOptionsTable.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/ConfigOptionsTable.tsx#L1) | - |
| 123 | `NEXT-RSC-001` | [apps/web/src/components/docs/CssVariableConsumers.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/CssVariableConsumers.tsx#L1) | - |
| 124 | `NEXT-RSC-001` | [apps/web/src/components/docs/CssVariableReferenceTable.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/CssVariableReferenceTable.tsx#L1) | - |
| 125 | `NEXT-RSC-001` | [apps/web/src/components/docs/HardcodedColorsTable.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/HardcodedColorsTable.tsx#L1) | - |
| 126 | `NEXT-RSC-001` | [apps/web/src/components/docs/HookCard.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/HookCard.tsx#L1) | - |
| 127 | `NEXT-RSC-001` | [apps/web/src/components/docs/IntegrationLogo.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/IntegrationLogo.tsx#L1) | - |
| 128 | `NEXT-RSC-001` | [apps/web/src/components/docs/LinkedDescription.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/LinkedDescription.tsx#L1) | - |
| 129 | `NEXT-RSC-001` | [apps/web/src/components/docs/OverviewHero.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/OverviewHero.tsx#L1) | - |
| 130 | `NEXT-RSC-001` | [apps/web/src/components/docs/PackageBadge.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/PackageBadge.tsx#L1) | - |
| 131 | `NEXT-RSC-001` | [apps/web/src/components/docs/ParamFlag.tsx:6](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/ParamFlag.tsx#L6) | - |
| 132 | `NEXT-RSC-001` | [apps/web/src/components/docs/PropsTable.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/PropsTable.tsx#L1) | - |
| 133 | `NEXT-RSC-001` | [apps/web/src/components/docs/ReleaseNotes.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/ReleaseNotes.tsx#L1) | - |
| 134 | `NEXT-RSC-001` | [apps/web/src/components/docs/SidebarBadge.tsx:2](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/SidebarBadge.tsx#L2) | - |
| 135 | `NEXT-RSC-001` | [apps/web/src/components/docs/TocFooter.tsx:7](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/TocFooter.tsx#L7) | - |
| 136 | `NEXT-RSC-001` | [apps/web/src/components/docs/TokenDefaultsBlock.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/TokenDefaultsBlock.tsx#L1) | - |
| 137 | `NEXT-RSC-001` | [apps/web/src/components/docs/changelog-date.ts:10](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/changelog-date.ts#L10) | - |
| 138 | `NEXT-RSC-001` | [apps/web/src/components/docs/component-reference-render.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/component-reference-render.tsx#L1) | - |
| 139 | `NEXT-RSC-001` | [apps/web/src/components/docs/config-reference-render.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/config-reference-render.tsx#L1) | - |
| 140 | `NEXT-RSC-001` | [apps/web/src/components/docs/index.ts:6](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/index.ts#L6) | - |
| 141 | `NEXT-RSC-001` | [apps/web/src/components/docs/inline-code.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/docs/inline-code.tsx#L1) | - |
| 142 | `NEXT-RSC-001` | [apps/web/src/components/mdx.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/components/mdx.tsx#L1) | - |
| 143 | `NEXT-RSC-001` | [apps/web/src/lib/agent-skills.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/agent-skills.ts#L1) | - |
| 144 | `NEXT-RSC-001` | [apps/web/src/lib/announcement-gate.mjs:12](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/announcement-gate.mjs#L12) | - |
| 145 | `NEXT-RSC-001` | [apps/web/src/lib/announcement-wrap.ts:10](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/announcement-wrap.ts#L10) | - |
| 146 | `NEXT-RSC-001` | [apps/web/src/lib/announcement.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/announcement.ts#L1) | - |
| 147 | `NEXT-RSC-001` | [apps/web/src/lib/banner-bench.ts:21](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/banner-bench.ts#L21) | - |
| 148 | `NEXT-RSC-001` | [apps/web/src/lib/bundle-size.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/bundle-size.ts#L1) | - |
| 149 | `NEXT-RSC-001` | [apps/web/src/lib/framework-docs.ts:14](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/framework-docs.ts#L14) | - |
| 150 | `NEXT-RSC-001` | [apps/web/src/lib/github-stars.ts:6](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/github-stars.ts#L6) | - |
| 151 | `NEXT-RSC-001` | [apps/web/src/lib/integrations-catalog.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/integrations-catalog.ts#L1) | - |
| 152 | `NEXT-RSC-001` | [apps/web/src/lib/layout.shared.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/layout.shared.tsx#L1) | - |
| 153 | `NEXT-RSC-001` | [apps/web/src/lib/project-health.ts:10](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/project-health.ts#L10) | - |
| 154 | `NEXT-RSC-001` | [apps/web/src/lib/search-index.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/search-index.ts#L1) | - |
| 155 | `NEXT-RSC-001` | [apps/web/src/lib/site.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/site.ts#L1) | - |
| 156 | `NEXT-RSC-001` | [apps/web/src/lib/source.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/source.ts#L1) | - |
| 157 | `NEXT-RSC-001` | [apps/web/src/lib/unlisted-pages.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/unlisted-pages.ts#L1) | - |
| 158 | `NEXT-RSC-001` | [apps/web/src/proxy.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/proxy.ts#L1) | - |
| 159 | `NEXT-RUNTIME-002` | [apps/web/src/app/.well-known/agent-skills/\[skill\]/SKILL.md/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/agent-skills/%5Bskill%5D/SKILL.md/route.ts#L1) | Unresolved configuration field cacheComponents |
| 160 | `NEXT-RUNTIME-002` | [apps/web/src/app/.well-known/agent-skills/index.json/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/agent-skills/index.json/route.ts#L1) | Unresolved configuration field cacheComponents |
| 161 | `NEXT-RUNTIME-002` | [apps/web/src/app/.well-known/ai-catalog.json/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/.well-known/ai-catalog.json/route.ts#L1) | Unresolved configuration field cacheComponents |
| 162 | `NEXT-RUNTIME-002` | [apps/web/src/app/api/\[...unmatched\]/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/%5B...unmatched%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 163 | `NEXT-RUNTIME-002` | [apps/web/src/app/api/csp-report/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/csp-report/route.ts#L1) | Unresolved configuration field cacheComponents |
| 164 | `NEXT-RUNTIME-002` | [apps/web/src/app/api/md/\[\[...slug\]\]/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/md/%5B%5B...slug%5D%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 165 | `NEXT-RUNTIME-002` | [apps/web/src/app/api/page-md/\[page\]/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/page-md/%5Bpage%5D/route.ts#L1) | Unresolved configuration field cacheComponents |
| 166 | `NEXT-RUNTIME-002` | [apps/web/src/app/api/search/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/api/search/route.ts#L1) | Unresolved configuration field cacheComponents |
| 167 | `NEXT-RUNTIME-002` | [apps/web/src/app/asset-404/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/asset-404/route.ts#L1) | Unresolved configuration field cacheComponents |
| 168 | `NEXT-RUNTIME-002` | [apps/web/src/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 169 | `NEXT-RUNTIME-002` | [apps/web/src/app/docs/layout.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/docs/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 170 | `NEXT-RUNTIME-002` | [apps/web/src/app/layout.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/layout.tsx#L1) | Unresolved configuration field cacheComponents |
| 171 | `NEXT-RUNTIME-002` | [apps/web/src/app/llms.txt/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/llms.txt/route.ts#L1) | Unresolved configuration field cacheComponents |
| 172 | `NEXT-RUNTIME-002` | [apps/web/src/app/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 173 | `NEXT-RUNTIME-002` | [apps/web/src/app/playground/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 174 | `NEXT-RUNTIME-002` | [apps/web/src/app/playground/preview/page.tsx:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/playground/preview/page.tsx#L1) | Unresolved configuration field cacheComponents |
| 175 | `NEXT-RUNTIME-002` | [apps/web/src/app/robots.txt/route.ts:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/app/robots.txt/route.ts#L1) | Unresolved configuration field cacheComponents |
| 176 | `NEXT-TARGET-001` | [apps/web/next.config.mjs:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/next.config.mjs#L1) | Unresolved configuration field target |
| 177 | `NEXT-WORKSPACE-001` | [apps/web/next.config.mjs:1](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 178 | `NUXT-011` | [sdk/nuxt/src/runtime/plugin.ts:37](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/nuxt/src/runtime/plugin.ts#L37) | A condition decides whether nuxt/app#getRouteRules runs |
| 179 | `PG-002` | [sdk/backend/src/\_\_tests\_\_/engines.ts:98](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/backend/src/__tests__/engines.ts#L98) | A condition decides whether pg#default.Pool runs |
| 180 | `PG-005` | [sdk/backend/src/\_\_tests\_\_/engines.ts:98](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/backend/src/__tests__/engines.ts#L98) | A condition decides whether pg#default.Pool runs |
| 181 | `PG-006` | [sdk/backend/src/\_\_tests\_\_/engines.ts:98](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/backend/src/__tests__/engines.ts#L98) | A condition decides whether pg#default.Pool runs |
| 182 | `PG-008` | [sdk/backend/src/\_\_tests\_\_/engines.ts:98](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/backend/src/__tests__/engines.ts#L98) | A condition decides whether pg#default.Pool runs |
| 183 | `PG-010` | [sdk/backend/src/\_\_tests\_\_/engines.ts:98](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/backend/src/__tests__/engines.ts#L98) | A condition decides whether pg#default.Pool runs |
| 184 | `PG-019` | [sdk/backend/src/\_\_tests\_\_/engines.ts:98](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/backend/src/__tests__/engines.ts#L98) | A condition decides whether pg#default.Pool runs |
| 185 | `REACT-001` | [apps/web/src/lib/source.ts:47](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/apps/web/src/lib/source.ts#L47) | A condition decides whether react#createElement runs |
| 186 | `REACT-011` | [sdk/react/src/primitives/OptOut.tsx:73](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/react/src/primitives/OptOut.tsx#L73) | Unresolved argument of react#useReducer |
| 187 | `REACT-013` | [sdk/devtools/src/hooks/useLanguageOverride.ts:29](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/devtools/src/hooks/useLanguageOverride.ts#L29) | Unresolved argument of react#useSyncExternalStore |
| 188 | `REACT-013` | [sdk/react/src/hooks/useConsent.ts:17](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/react/src/hooks/useConsent.ts#L17) | Unresolved argument of react#useSyncExternalStore |
| 189 | `REACT-013` | [sdk/react/src/hooks/useLanguage.ts:35](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/react/src/hooks/useLanguage.ts#L35) | Unresolved argument of react#useSyncExternalStore |
| 190 | `REACT-013` | [sdk/react/src/hooks/useRuntimeSelector.ts:13](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/react/src/hooks/useRuntimeSelector.ts#L13) | Unresolved argument of react#useSyncExternalStore |
| 191 | `REACT-013` | [sdk/react/src/hooks/useTranslations.ts:15](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/react/src/hooks/useTranslations.ts#L15) | Unresolved argument of react#useSyncExternalStore |
| 192 | `REACT-016` | [sdk/react/src/context/CookieYesProvider.tsx:168](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/react/src/context/CookieYesProvider.tsx#L168) | A condition decides whether react#useEffect runs |
| 193 | `REACT-018` | [sdk/react/src/context/CookieYesProvider.tsx:168](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/react/src/context/CookieYesProvider.tsx#L168) | A condition decides whether react#useEffect runs |
| 194 | `REACT-DOM-003` | [sdk/react/src/controls/RecallButton.tsx:50](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/react/src/controls/RecallButton.tsx#L50) | A condition decides whether react-dom#createPortal runs |
| 195 | `REACT-DOM-003` | [sdk/react/src/primitives/Banner.tsx:86](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/react/src/primitives/Banner.tsx#L86) | A condition decides whether react-dom#createPortal runs |
| 196 | `SVELTE-006` | [sdk/svelte/src/\_\_tests\_\_/driver.ts:48](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/driver.ts#L48) | Cannot verify svelte#mount target, anchor, renderer |
| 197 | `SVELTE-006` | [sdk/svelte/src/\_\_tests\_\_/google-maps-embed.browser.test.ts:47](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/google-maps-embed.browser.test.ts#L47) | Cannot verify svelte#mount target, anchor, renderer |
| 198 | `SVELTE-006` | [sdk/svelte/src/\_\_tests\_\_/youtube-embed.browser.test.ts:46](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/youtube-embed.browser.test.ts#L46) | Cannot verify svelte#mount target, anchor, renderer |
| 199 | `SVELTE-007` | [sdk/svelte/src/\_\_tests\_\_/CookieYesProvider.test.ts:185](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/CookieYesProvider.test.ts#L185) | Cannot verify svelte#hydrate target |
| 200 | `SVELTE-007` | [sdk/svelte/src/\_\_tests\_\_/GoogleMapsEmbed.test.ts:179](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/GoogleMapsEmbed.test.ts#L179) | Cannot verify svelte#hydrate target |
| 201 | `SVELTE-007` | [sdk/svelte/src/\_\_tests\_\_/YouTubeEmbed.test.ts:183](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/YouTubeEmbed.test.ts#L183) | Cannot verify svelte#hydrate target |
| 202 | `SVELTE-007` | [sdk/svelte/src/\_\_tests\_\_/first-paint.browser.test.ts:55](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/first-paint.browser.test.ts#L55) | Cannot verify svelte#hydrate target |
| 203 | `SVELTE-007` | [sdk/svelte/src/\_\_tests\_\_/hydration.test.ts:70](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/hydration.test.ts#L70) | Cannot verify svelte#hydrate target |
| 204 | `SVELTE-008` | [sdk/svelte/src/\_\_tests\_\_/driver.ts:53](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/driver.ts#L53) | A condition decides whether svelte#unmount runs |
| 205 | `SVELTE-008` | [sdk/svelte/src/\_\_tests\_\_/google-maps-embed.browser.test.ts:59](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/google-maps-embed.browser.test.ts#L59) | A condition decides whether svelte#unmount runs |
| 206 | `SVELTE-008` | [sdk/svelte/src/\_\_tests\_\_/youtube-embed.browser.test.ts:58](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/svelte/src/__tests__/youtube-embed.browser.test.ts#L58) | A condition decides whether svelte#unmount runs |
| 207 | `TQ-ROUTER-004` | [sdk/tanstackstart/test/fixtures/basic/src/router.tsx:7](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/tanstackstart/test/fixtures/basic/src/router.tsx#L7) | Cannot verify @tanstack/react-router#createRouter routeTree |
| 208 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/CookieYesProvider.test.ts:133](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/CookieYesProvider.test.ts#L133) | Unresolved argument of vue#createApp |
| 209 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/CookieYesProvider.test.ts:134](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/CookieYesProvider.test.ts#L134) | Unresolved argument of vue#createApp |
| 210 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/contract.test.ts:156](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/contract.test.ts#L156) | Unresolved argument of vue#createSSRApp |
| 211 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/driver.ts:61](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/driver.ts#L61) | Unresolved argument of vue#createApp |
| 212 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/driver.ts:80](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/driver.ts#L80) | Unresolved argument of vue#createSSRApp |
| 213 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/first-paint.browser.test.ts:33](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/first-paint.browser.test.ts#L33) | Unresolved argument of vue#createSSRApp |
| 214 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/first-paint.browser.test.ts:60](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/first-paint.browser.test.ts#L60) | Unresolved argument of vue#createSSRApp |
| 215 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/hydration.test.ts:72](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/hydration.test.ts#L72) | Unresolved argument of vue#createSSRApp |
| 216 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/hydration.test.ts:89](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/hydration.test.ts#L89) | Unresolved argument of vue#createSSRApp |
| 217 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/markup-parity.test.ts:102](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/markup-parity.test.ts#L102) | Unresolved argument of vue#createSSRApp |
| 218 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/plugin.test.ts:80](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/plugin.test.ts#L80) | Unresolved argument of vue#createApp |
| 219 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/ssr-first-paint.test.ts:18](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/ssr-first-paint.test.ts#L18) | Unresolved argument of vue#createSSRApp |
| 220 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/ssr-no-dom.test.ts:16](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/ssr-no-dom.test.ts#L16) | Unresolved argument of vue#createSSRApp |
| 221 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/ssr-returning-visitor.test.ts:52](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/ssr-returning-visitor.test.ts#L52) | Unresolved argument of vue#createSSRApp |
| 222 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/ssr-returning-visitor.test.ts:112](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/ssr-returning-visitor.test.ts#L112) | Unresolved argument of vue#createSSRApp |
| 223 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/test-utils.ts:52](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/test-utils.ts#L52) | Unresolved argument of vue#createSSRApp |
| 224 | `VUE-005` | [sdk/vue/src/\_\_tests\_\_/test-utils.ts:66](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/test-utils.ts#L66) | Unresolved argument of vue#createSSRApp |
| 225 | `VUE-007` | [sdk/nuxt/src/\_\_tests\_\_/CookieYesRoot.test.ts:35](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/nuxt/src/__tests__/CookieYesRoot.test.ts#L35) | Unresolved argument of vue#createSSRApp |
| 226 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/CookieYesProvider.test.ts:135](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/CookieYesProvider.test.ts#L135) | Unresolved argument of vue#createApp |
| 227 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/CookieYesProvider.test.ts:136](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/CookieYesProvider.test.ts#L136) | Unresolved argument of vue#createApp |
| 228 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/contract.test.ts:157](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/contract.test.ts#L157) | Unresolved argument of vue#createSSRApp |
| 229 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/driver.ts:81](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/driver.ts#L81) | Unresolved argument of vue#createSSRApp |
| 230 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/first-paint.browser.test.ts:34](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/first-paint.browser.test.ts#L34) | Unresolved argument of vue#createSSRApp |
| 231 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/first-paint.browser.test.ts:61](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/first-paint.browser.test.ts#L61) | Unresolved argument of vue#createSSRApp |
| 232 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/hydration.test.ts:73](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/hydration.test.ts#L73) | Unresolved argument of vue#createSSRApp |
| 233 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/hydration.test.ts:93](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/hydration.test.ts#L93) | Unresolved argument of vue#createSSRApp |
| 234 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/markup-parity.test.ts:103](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/markup-parity.test.ts#L103) | Unresolved argument of vue#createSSRApp |
| 235 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/plugin.test.ts:129](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/plugin.test.ts#L129) | Unresolved argument of vue#createApp |
| 236 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/ssr-first-paint.test.ts:19](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/ssr-first-paint.test.ts#L19) | Unresolved argument of vue#createSSRApp |
| 237 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/ssr-no-dom.test.ts:17](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/ssr-no-dom.test.ts#L17) | Unresolved argument of vue#createSSRApp |
| 238 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/ssr-returning-visitor.test.ts:53](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/ssr-returning-visitor.test.ts#L53) | Unresolved argument of vue#createSSRApp |
| 239 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/ssr-returning-visitor.test.ts:113](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/ssr-returning-visitor.test.ts#L113) | Unresolved argument of vue#createSSRApp |
| 240 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/test-utils.ts:53](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/test-utils.ts#L53) | Unresolved argument of vue#createSSRApp |
| 241 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/test-utils.ts:67](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/test-utils.ts#L67) | Unresolved argument of vue#createSSRApp |
| 242 | `VUE-007` | [sdk/vue/src/\_\_tests\_\_/test-utils.ts:77](https://github.com/cookieyes/cookieyes/blob/201dbae46f448c0d9ed68af8f530a3d2c0af4ab1/sdk/vue/src/__tests__/test-utils.ts#L77) | Unresolved argument of vue#createApp |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 805 | 0 | 247 |
| `next` | 16.2.11, 16.3.6 | 0 | 6 | 177 | 724 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 875 |
| `@testing-library/user-event` | 14.6.7 | 0 | 408 | 0 | 0 |
| `react` | 19.2.7, 19.2.8 | 0 | 271 | 9 | 0 |
| `vue` | 3.5.46 | 0 | 67 | 35 | 0 |
| `playwright` | 1.61.1 | 0 | 20 | 0 | 0 |
| `svelte` | 5.57.3 | 0 | 6 | 11 | 0 |
| `pg` | 8.23.1 | 0 | 5 | 6 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `@tanstack/react-router` | 1.171.0 | 0 | 4 | 1 | 0 |
| `react-dom` | 19.2.7, 19.2.8 | 0 | 3 | 2 | 0 |
| `nuxt` | 4.7.1 | 0 | 3 | 1 | 0 |
| `@sveltejs/kit` | 2.70.4 | 0 | 0 | 0 | 3 |
| `astro` | 7.4.12 | 0 | 2 | 0 | 0 |
| `vite` | 8.3.8, 8.4.0 | 0 | 2 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,608** | **242** | **1,850** |

<details>
<summary>Results by rule (111 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-001`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/package.json#L219-L221) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 345 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 15 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 345 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 6 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 3 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 17 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 17 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 5 | 3 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 6 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 0 | 1 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 82 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 17 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 17 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NUXT-001`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/package.json#L205-L207) | 0 | 1 | 0 | 0 |
| [`NUXT-004`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/state.ts#L23-L28) | 0 | 2 | 0 | 0 |
| [`NUXT-011`](https://github.com/nuxt/nuxt/blob/da381c44540ad418531867068abdc872d22f0b78/packages/nuxt/src/app/composables/manifest.ts#L74-L78) | 0 | 0 | 1 | 0 |
| [`PG-002`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L467-L483) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`PG-005`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L446) | 0 | 0 | 1 | 0 |
| [`PG-006`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 0 | 1 | 0 |
| [`PG-008`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L152-L155) | 0 | 0 | 1 | 0 |
| [`PG-009`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/client.js#L668-L698) | 0 | 1 | 0 | 0 |
| [`PG-010`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/lib/query.js#L160-L162) | 0 | 0 | 1 | 0 |
| [`PG-018`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L499) | 0 | 1 | 0 | 0 |
| [`PG-019`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L431-L439) | 0 | 0 | 1 | 0 |
| [`PG-021`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L190-L194) | 0 | 1 | 0 | 0 |
| [`PG-022`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg-pool/index.js#L488-L494) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 8 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 6 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 6 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 1 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 35 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 5 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 7 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 79 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 17 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 121 | 1 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 2 | 0 |
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 2 | 0 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 3 | 0 |
| [`SVELTE-007`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L102-L104) | 0 | 0 | 5 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 4 | 3 | 0 |
| [`SVELTEKIT-001`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/package.json#L197-L199) | 0 | 0 | 0 | 1 |
| [`SVELTEKIT-008`](https://github.com/sveltejs/kit/blob/b7148c5cafb8540304dee66bd9c8032f4990afa5/packages/kit/src/runtime/app/environment/index.js#L1-L7) | 0 | 0 | 0 | 2 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 174 | 0 | 1 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 80 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 3 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 175 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 80 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 1 | 0 | 174 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 8 | 0 | 72 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 28 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 175 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 80 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 120 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 97 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 10 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 10 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 3 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 10 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 20 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 20 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 10 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 107 | 0 | 0 |
| [`TQ-ROUTER-004`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L10-L16) | 0 | 0 | 1 | 0 |
| [`TQ-ROUTER-010`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/createRouterFunction.md#L6-L16) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-016`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/RouterOptionsType.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-017`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/docs/router/api/router/LinkOptionsType.md#L34-L39) | 0 | 1 | 0 | 0 |
| [`TQ-ROUTER-018`](https://github.com/TanStack/router/blob/b8fbe03407df72f2c951a40b66255a47ff70635a/packages/router-core/src/router.ts#L1461-L1463) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 273 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 503 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 13 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 34 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 18 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 34 |
| [`VUE-004`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L262-L265) | 0 | 24 | 0 | 0 |
| [`VUE-005`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L257-L261) | 0 | 7 | 17 | 0 |
| [`VUE-006`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-dom/src/index.ts#L113-L115) | 0 | 6 | 0 | 0 |
| [`VUE-007`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiCreateApp.ts#L295-L320) | 0 | 0 | 18 | 0 |
| [`VUE-008`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/runtime-core/src/apiWatch.ts#L134-L147) | 0 | 11 | 0 | 0 |
| [`VUE-009`](https://github.com/vuejs/core/blob/66fe123e2cf87e5e9ee752e0d90af2494ca3048c/packages/reactivity/src/computed.ts#L198-L211) | 0 | 19 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@sveltejs/kit` 2.70.4 (rules cover 3.x), `vitest` 4.1.10 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@sveltejs/kit`, `@tanstack/react-router`, `@testing-library/react`, `@vitejs/plugin-react`, `astro`, `next`, `nuxt`, `react`, `react-dom`, `svelte`, `vite`, `vitest`, `vue`, so their rules did not run.
- **No rule pack.** 47 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/cli`, `@astrojs/check`, `@astrojs/node`, `@biomejs/biome`, `@changesets/cli`, `@clack/prompts`, `@electric-sql/pglite`, `@nuxt/kit`, `@nuxt/test-utils`, `@rollup/plugin-commonjs`, `@rollup/plugin-node-resolve`, `@rollup/plugin-terser`, `@sveltejs/adapter-node`, `@sveltejs/adapter-static`, `@sveltejs/package`, `@sveltejs/vite-plugin-svelte`, `@tailwindcss/postcss`, `@tanstack/react-start`, `@testing-library/dom`, `@testing-library/svelte`, `@types/mdx`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@vitejs/plugin-vue`, `@vitest/browser-playwright`, `@vitest/coverage-v8`, `@vue/test-utils`, `axe-core`, `execa`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui`, `jsdom`, `next-themes`, `picocolors`, `postcss`, `publint`, `rollup`, `rollup-plugin-dts`, `rollup-plugin-esbuild`, `semver`, `svelte-check`, `turbo`, `typescript`, `vue-tsc`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/cookieyes/cookieyes.git
cd cookieyes
git checkout 201dbae46f448c0d9ed68af8f530a3d2c0af4ab1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
