# 0xarg/openscope

The scan reported no problems. 73 of the 1,546 checks stayed open.

| | |
|---|---|
| Project | [0xarg/openscope](https://github.com/0xarg/openscope) |
| Commit | [`677506d`](https://github.com/0xarg/openscope/tree/677506d47796b8e8ad0283ff6afaf6956bba9f24) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 154 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,546 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 597 | The code follows the rule |
| Open | 73 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 876 | The rule does not concern this place or the installed version |
| **Total** | **1,546** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [0xarg__openscope.csv](0xarg__openscope.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 30 | Another function builds it. |
| The call cannot be followed | 25 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 18 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **73** | |

<details>
<summary>All 73 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [app/api/issue/track/route.ts:39](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/track/route.ts#L39) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-006` | [lib/utils/mapGithubRepo.ts:8](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/lib/utils/mapGithubRepo.ts#L8) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 3 | `AXIOS-006` | [lib/utils/mapGithubRepo.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/lib/utils/mapGithubRepo.ts#L17) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 4 | `AXIOS-009` | [app/api/issue/track/route.ts:39](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/track/route.ts#L39) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 5 | `AXIOS-009` | [lib/utils/mapGithubRepo.ts:8](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/lib/utils/mapGithubRepo.ts#L8) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 6 | `AXIOS-009` | [lib/utils/mapGithubRepo.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/lib/utils/mapGithubRepo.ts#L17) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 7 | `AXIOS-012` | [app/api/issue/track/route.ts:39](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/track/route.ts#L39) | Cannot verify axios#default.get validateStatus |
| 8 | `AXIOS-012` | [lib/utils/mapGithubRepo.ts:8](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/lib/utils/mapGithubRepo.ts#L8) | Cannot verify axios#default.get validateStatus |
| 9 | `AXIOS-012` | [lib/utils/mapGithubRepo.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/lib/utils/mapGithubRepo.ts#L17) | Cannot verify axios#default.get validateStatus |
| 10 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 11 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 12 | `NEXT-HANDLER-001` | [app/api/githubTrending/route.ts:6](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/githubTrending/route.ts#L6) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/issue/ai/advance/route.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/ai/advance/route.ts#L17) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [app/api/issue/ai/basic/route.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/ai/basic/route.ts#L17) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/issue/info/route.ts:5](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/info/route.ts#L5) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [app/api/issue/track/route.ts:13](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/track/route.ts#L13) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [app/api/issue/track/route.ts:148](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/track/route.ts#L148) | Unresolved result flow for DELETE |
| 18 | `NEXT-HANDLER-001` | [app/api/issues/route.ts:8](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issues/route.ts#L8) | Unresolved result flow for GET |
| 19 | `NEXT-HANDLER-001` | [app/api/issues/route.ts:73](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issues/route.ts#L73) | Unresolved result flow for POST |
| 20 | `NEXT-HANDLER-001` | [app/api/issues/tracked/ids/route.ts:7](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issues/tracked/ids/route.ts#L7) | Unresolved result flow for GET |
| 21 | `NEXT-HANDLER-001` | [app/api/issues/tracked/route.ts:6](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issues/tracked/route.ts#L6) | Unresolved result flow for GET |
| 22 | `NEXT-HANDLER-001` | [app/api/repository/ai/advance/route.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/ai/advance/route.ts#L17) | Unresolved result flow for POST |
| 23 | `NEXT-HANDLER-001` | [app/api/repository/ai/basic/route.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/ai/basic/route.ts#L17) | Unresolved result flow for POST |
| 24 | `NEXT-HANDLER-001` | [app/api/repository/info/route.ts:5](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/info/route.ts#L5) | Unresolved result flow for GET |
| 25 | `NEXT-HANDLER-001` | [app/api/repository/route.ts:12](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/route.ts#L12) | Unresolved result flow for GET |
| 26 | `NEXT-HANDLER-001` | [app/api/repository/route.ts:44](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/route.ts#L44) | Unresolved result flow for POST |
| 27 | `NEXT-HANDLER-001` | [app/api/repository/route.ts:135](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/route.ts#L135) | Unresolved result flow for DELETE |
| 28 | `NEXT-HANDLER-001` | [app/api/repository/tracked/ids/route.ts:7](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/tracked/ids/route.ts#L7) | Unresolved result flow for GET |
| 29 | `NEXT-HANDLER-001` | [app/api/user/github/sync/route.ts:7](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/github/sync/route.ts#L7) | Unresolved result flow for GET |
| 30 | `NEXT-HANDLER-001` | [app/api/user/issue/route.ts:7](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/issue/route.ts#L7) | Unresolved result flow for GET |
| 31 | `NEXT-HANDLER-001` | [app/api/user/issue/route.ts:49](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/issue/route.ts#L49) | Unresolved result flow for PUT |
| 32 | `NEXT-HANDLER-001` | [app/api/user/route.ts:8](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/route.ts#L8) | Unresolved result flow for GET |
| 33 | `NEXT-HANDLER-001` | [app/api/user/route.ts:53](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/route.ts#L53) | Unresolved result flow for POST |
| 34 | `NEXT-HANDLER-001` | [app/api/user/route.ts:91](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/route.ts#L91) | Unresolved result flow for DELETE |
| 35 | `NEXT-HANDLER-001` | [app/api/user/track/issues/route.ts:6](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/track/issues/route.ts#L6) | Unresolved result flow for GET |
| 36 | `NEXT-HANDLER-001` | [app/api/user/track/issues/route.ts:45](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/track/issues/route.ts#L45) | Unresolved result flow for POST |
| 37 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 38 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 39 | `NEXT-ISR-001` | [app/api/githubTrending/route.ts:6](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/githubTrending/route.ts#L6) | Unsupported invocation expression |
| 40 | `NEXT-ISR-001` | [app/api/issue/ai/advance/route.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/ai/advance/route.ts#L17) | Unresolved invocation target |
| 41 | `NEXT-ISR-001` | [app/api/issue/ai/basic/route.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/ai/basic/route.ts#L17) | Unresolved invocation target |
| 42 | `NEXT-ISR-001` | [app/api/issue/info/route.ts:5](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/info/route.ts#L5) | Unsupported invocation path |
| 43 | `NEXT-ISR-001` | [app/api/issue/track/route.ts:13](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/track/route.ts#L13) | Unresolved invocation target |
| 44 | `NEXT-ISR-001` | [app/api/issue/track/route.ts:148](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issue/track/route.ts#L148) | Unresolved invocation target |
| 45 | `NEXT-ISR-001` | [app/api/issues/route.ts:8](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issues/route.ts#L8) | Unsupported invocation path |
| 46 | `NEXT-ISR-001` | [app/api/issues/route.ts:73](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issues/route.ts#L73) | Unresolved invocation target |
| 47 | `NEXT-ISR-001` | [app/api/issues/tracked/ids/route.ts:7](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issues/tracked/ids/route.ts#L7) | Unresolved invocation target |
| 48 | `NEXT-ISR-001` | [app/api/issues/tracked/route.ts:6](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/issues/tracked/route.ts#L6) | Unresolved invocation target |
| 49 | `NEXT-ISR-001` | [app/api/repository/ai/advance/route.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/ai/advance/route.ts#L17) | Unresolved invocation target |
| 50 | `NEXT-ISR-001` | [app/api/repository/ai/basic/route.ts:17](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/ai/basic/route.ts#L17) | Unresolved invocation target |
| 51 | `NEXT-ISR-001` | [app/api/repository/info/route.ts:5](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/info/route.ts#L5) | Unsupported invocation path |
| 52 | `NEXT-ISR-001` | [app/api/repository/route.ts:12](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/route.ts#L12) | Unresolved invocation target |
| 53 | `NEXT-ISR-001` | [app/api/repository/route.ts:44](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/route.ts#L44) | Unresolved invocation target |
| 54 | `NEXT-ISR-001` | [app/api/repository/route.ts:135](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/route.ts#L135) | Unresolved invocation target |
| 55 | `NEXT-ISR-001` | [app/api/repository/tracked/ids/route.ts:7](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/repository/tracked/ids/route.ts#L7) | Unresolved invocation target |
| 56 | `NEXT-ISR-001` | [app/api/user/github/sync/route.ts:7](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/github/sync/route.ts#L7) | Unresolved invocation target |
| 57 | `NEXT-ISR-001` | [app/api/user/issue/route.ts:7](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/issue/route.ts#L7) | Unresolved invocation target |
| 58 | `NEXT-ISR-001` | [app/api/user/issue/route.ts:49](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/issue/route.ts#L49) | Unresolved invocation target |
| 59 | `NEXT-ISR-001` | [app/api/user/route.ts:8](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/route.ts#L8) | Unresolved invocation target |
| 60 | `NEXT-ISR-001` | [app/api/user/route.ts:53](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/route.ts#L53) | Unresolved invocation target |
| 61 | `NEXT-ISR-001` | [app/api/user/route.ts:91](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/route.ts#L91) | Unresolved invocation target |
| 62 | `NEXT-ISR-001` | [app/api/user/track/issues/route.ts:6](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/track/issues/route.ts#L6) | Unresolved invocation target |
| 63 | `NEXT-ISR-001` | [app/api/user/track/issues/route.ts:45](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/user/track/issues/route.ts#L45) | Unresolved invocation target |
| 64 | `NEXT-LINK-001` | [components/devlens/app-header.tsx:73](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/components/devlens/app-header.tsx#L73) | Cannot verify next/link#default href, as |
| 65 | `NEXT-LINK-001` | [components/devlens/app-header.tsx:189](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/components/devlens/app-header.tsx#L189) | Cannot verify next/link#default href, as |
| 66 | `NEXT-LINK-001` | [components/devlens/app-sidebar-demo.tsx:100](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/components/devlens/app-sidebar-demo.tsx#L100) | Cannot verify next/link#default href, as |
| 67 | `NEXT-LINK-001` | [components/devlens/app-sidebar.tsx:104](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/components/devlens/app-sidebar.tsx#L104) | Cannot verify next/link#default href, as |
| 68 | `NEXT-LINK-001` | [components/nav-link.tsx:24](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/components/nav-link.tsx#L24) | Cannot verify next/link#default href, as |
| 69 | `NEXT-PROXY-002` | [proxy.ts:1](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/proxy.ts#L1) | Unresolved file contract |
| 70 | `NEXTAUTH-002` | [app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 71 | `NEXTAUTH-003` | [proxy.ts:9](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/proxy.ts#L9) | Cannot verify next-auth/jwt#getToken req |
| 72 | `RHF-001` | [components/ui/form.tsx:28](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/components/ui/form.tsx#L28) | Cannot verify react-hook-form#Controller render |
| 73 | `RHF-010` | [components/ui/form.tsx:28](https://github.com/0xarg/openscope/blob/677506d47796b8e8ad0283ff6afaf6956bba9f24/components/ui/form.tsx#L28) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.1 | 0 | 247 | 60 | 859 |
| `react` | 19.2.0 | 0 | 263 | 0 | 0 |
| `axios` | 1.13.1 | 0 | 55 | 9 | 11 |
| `next-auth` | 4.24.12 | 0 | 21 | 2 | 0 |
| `@prisma/client` | 7.0.1 | 0 | 8 | 0 | 0 |
| `openai` | 6.9.1 | 0 | 0 | 0 | 6 |
| `zod` | 4.1.12 | 0 | 3 | 0 | 0 |
| `react-hook-form` | 7.69.0 | 0 | 0 | 2 | 0 |
| `@tanstack/react-table` | 8.21.3 | 0 | 0 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **597** | **73** | **876** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 11 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 28 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 8 | 3 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 6 | 3 | 2 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 3 | 8 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 360 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 39 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 360 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 42 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 21 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 15 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 27 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 27 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 89 | 5 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 22 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 36 | 0 | 21 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 27 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 40 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 21 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 20 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 1 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 1 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 4 |
| [`PRISMA-001`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/getPrismaClient.ts#L927-L951) | 0 | 1 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 1 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 1 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 1 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 1 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 1 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 1 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 160 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 27 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 68 | 0 | 0 |
| [`RHF-001`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/controller.tsx#L25-L25) | 0 | 0 | 1 | 0 |
| [`RHF-010`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/logic/isNameInFieldArray.ts#L3-L9) | 0 | 0 | 1 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-table` 8.21.3 (rules cover 9.x), `openai` 6.9.1 (rules cover 7.x).
- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 74 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/prisma-adapter`, `@neondatabase/serverless`, `@prisma/adapter-neon`, `@prisma/extension-accelerate`, `@radix-ui/react-accordion`, `@radix-ui/react-alert-dialog`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toast`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/axios`, `@types/date-fns`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/showdown`, `@types/simple-icons`, `@vercel/analytics`, `autoprefixer`, `baseline-browser-mapping`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv`, `embla-carousel-react`, `eslint`, `eslint-config-next`, `framer-motion`, `input-otp`, `lucide-react`, `motion`, `next-themes`, `postcss`, `prisma`, `react-day-picker`, `react-markdown`, `react-resizable-panels`, `react-syntax-highlighter`, `recharts`, `remark-gfm`, `showdown`, `simple-icons`, `sonner`, `swr`, `tailwind-animate`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `tw-animate-css`, `typescript`, `vaul`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/0xarg/openscope.git
cd openscope
git checkout 677506d47796b8e8ad0283ff6afaf6956bba9f24
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
