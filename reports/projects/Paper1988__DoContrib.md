# Paper1988/DoContrib

The scan reported no problems. 49 of the 868 checks stayed open.

| | |
|---|---|
| Project | [Paper1988/DoContrib](https://github.com/Paper1988/DoContrib), "A platform to contribute to open source projects" |
| Commit | [`efc6b67`](https://github.com/Paper1988/DoContrib/tree/efc6b679679443a22fa41a8c72b5b5544324de38) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 134 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 868 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 255 | The code follows the rule |
| Open | 49 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 564 | The rule does not concern this place or the installed version |
| **Total** | **868** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Paper1988__DoContrib.csv](Paper1988__DoContrib.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 22 | Another function builds it. |
| The call cannot be followed | 18 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **49** | |

<details>
<summary>All 49 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 2 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 3 | `NEXT-HANDLER-001` | [app/api/contributions/route.ts:4](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/contributions/route.ts#L4) | Unresolved result flow for POST |
| 4 | `NEXT-HANDLER-001` | [app/api/liveblocks-auth/route.ts:26](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/liveblocks-auth/route.ts#L26) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [app/api/profile/\[userId\]/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/profile/%5BuserId%5D/route.ts#L5) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [app/api/profile/\[userId\]/route.ts:49](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/profile/%5BuserId%5D/route.ts#L49) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [app/api/profile/\[userId\]/stats/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/profile/%5BuserId%5D/stats/route.ts#L5) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [app/api/projects/\[projectId\]/members/\[memberId\]/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/%5BprojectId%5D/members/%5BmemberId%5D/route.ts#L5) | Unresolved result flow for PATCH |
| 9 | `NEXT-HANDLER-001` | [app/api/projects/\[projectId\]/members/\[memberId\]/route.ts:47](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/%5BprojectId%5D/members/%5BmemberId%5D/route.ts#L47) | Unresolved result flow for DELETE |
| 10 | `NEXT-HANDLER-001` | [app/api/projects/\[projectId\]/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/%5BprojectId%5D/route.ts#L5) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [app/api/projects/documents/\[id\]/contributions/route.ts:4](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/%5Bid%5D/contributions/route.ts#L4) | Unresolved result flow for GET |
| 12 | `NEXT-HANDLER-001` | [app/api/projects/documents/\[id\]/route.ts:34](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/%5Bid%5D/route.ts#L34) | Unresolved result flow for GET |
| 13 | `NEXT-HANDLER-001` | [app/api/projects/documents/\[id\]/route.ts:52](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/%5Bid%5D/route.ts#L52) | Unresolved result flow for PATCH |
| 14 | `NEXT-HANDLER-001` | [app/api/projects/documents/\[id\]/route.ts:85](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/%5Bid%5D/route.ts#L85) | Unresolved result flow for DELETE |
| 15 | `NEXT-HANDLER-001` | [app/api/projects/documents/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/route.ts#L5) | Unresolved result flow for GET |
| 16 | `NEXT-HANDLER-001` | [app/api/projects/documents/route.ts:47](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/route.ts#L47) | Unresolved result flow for POST |
| 17 | `NEXT-HANDLER-001` | [app/api/projects/join/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/join/route.ts#L5) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [app/api/projects/route.ts:8](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/route.ts#L8) | Unresolved result flow for POST |
| 19 | `NEXT-HANDLER-001` | [app/api/projects/route.ts:58](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/route.ts#L58) | Unresolved result flow for GET |
| 20 | `NEXT-HANDLER-001` | [app/api/users/route.ts:4](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/users/route.ts#L4) | Unresolved result flow for GET |
| 21 | `NEXT-IMAGE-001` | [app/projects/\[projectId\]/settings/page.tsx:197](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/projects/%5BprojectId%5D/settings/page.tsx#L197) | Cannot verify next/image#default width, height |
| 22 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 23 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 24 | `NEXT-ISR-001` | [app/api/contributions/route.ts:4](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/contributions/route.ts#L4) | Unresolved invocation target |
| 25 | `NEXT-ISR-001` | [app/api/liveblocks-auth/route.ts:26](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/liveblocks-auth/route.ts#L26) | Unsupported invocation path |
| 26 | `NEXT-ISR-001` | [app/api/profile/\[userId\]/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/profile/%5BuserId%5D/route.ts#L5) | Unsupported invocation path |
| 27 | `NEXT-ISR-001` | [app/api/profile/\[userId\]/route.ts:49](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/profile/%5BuserId%5D/route.ts#L49) | Unsupported invocation path |
| 28 | `NEXT-ISR-001` | [app/api/profile/\[userId\]/stats/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/profile/%5BuserId%5D/stats/route.ts#L5) | Unsupported invocation path |
| 29 | `NEXT-ISR-001` | [app/api/projects/\[projectId\]/members/\[memberId\]/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/%5BprojectId%5D/members/%5BmemberId%5D/route.ts#L5) | Unsupported invocation path |
| 30 | `NEXT-ISR-001` | [app/api/projects/\[projectId\]/members/\[memberId\]/route.ts:47](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/%5BprojectId%5D/members/%5BmemberId%5D/route.ts#L47) | Unsupported invocation path |
| 31 | `NEXT-ISR-001` | [app/api/projects/\[projectId\]/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/%5BprojectId%5D/route.ts#L5) | Unsupported invocation path |
| 32 | `NEXT-ISR-001` | [app/api/projects/documents/\[id\]/contributions/route.ts:4](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/%5Bid%5D/contributions/route.ts#L4) | Unresolved invocation target |
| 33 | `NEXT-ISR-001` | [app/api/projects/documents/\[id\]/route.ts:34](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/%5Bid%5D/route.ts#L34) | Unsupported invocation path |
| 34 | `NEXT-ISR-001` | [app/api/projects/documents/\[id\]/route.ts:52](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/%5Bid%5D/route.ts#L52) | Unsupported invocation path |
| 35 | `NEXT-ISR-001` | [app/api/projects/documents/\[id\]/route.ts:85](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/%5Bid%5D/route.ts#L85) | Unsupported invocation path |
| 36 | `NEXT-ISR-001` | [app/api/projects/documents/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/route.ts#L5) | Unsupported invocation path |
| 37 | `NEXT-ISR-001` | [app/api/projects/documents/route.ts:47](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/documents/route.ts#L47) | Unsupported invocation path |
| 38 | `NEXT-ISR-001` | [app/api/projects/join/route.ts:5](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/join/route.ts#L5) | Unsupported invocation path |
| 39 | `NEXT-ISR-001` | [app/api/projects/route.ts:8](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/route.ts#L8) | Unsupported invocation path |
| 40 | `NEXT-ISR-001` | [app/api/projects/route.ts:58](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/projects/route.ts#L58) | Unsupported invocation path |
| 41 | `NEXT-ISR-001` | [app/api/users/route.ts:4](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/users/route.ts#L4) | Unresolved invocation target |
| 42 | `NEXT-LINK-001` | [app/contact/page.tsx:51](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/contact/page.tsx#L51) | Cannot verify next/link#default href, as |
| 43 | `NEXT-LINK-001` | [primitives/Button/Button.tsx:58](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/primitives/Button/Button.tsx#L58) | Cannot verify next/link#default href, as |
| 44 | `NEXTAUTH-002` | [app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 45 | `NEXTAUTH-003` | [proxy.ts:6](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/proxy.ts#L6) | Cannot verify next-auth/jwt#getToken req |
| 46 | `SUPABASE-002` | [lib/auth.ts:6](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/lib/auth.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 47 | `SUPABASE-002` | [lib/supabase/supabaseAdmin.ts:4](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/lib/supabase/supabaseAdmin.ts#L4) | Unresolved argument of @supabase/supabase-js#createClient |
| 48 | `SUPABASE-003` | [lib/auth.ts:6](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/lib/auth.ts#L6) | Unresolved argument of @supabase/supabase-js#createClient |
| 49 | `SUPABASE-003` | [lib/supabase/supabaseAdmin.ts:4](https://github.com/Paper1988/DoContrib/blob/efc6b679679443a22fa41a8c72b5b5544324de38/lib/supabase/supabaseAdmin.ts#L4) | Unresolved argument of @supabase/supabase-js#createClient |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.4 | 0 | 140 | 43 | 563 |
| `react` | 19.2.3 | 0 | 91 | 0 | 0 |
| `axios` | 1.13.5 | 0 | 20 | 0 | 1 |
| `@supabase/supabase-js` | 2.91.1 | 0 | 2 | 4 | 0 |
| `next-auth` | 4.24.13 | 0 | 2 | 2 | 0 |
| `@tanstack/react-query` | 5.90.21 | 0 | 0 | 0 | 0 |
| `nodemailer` | 8.0.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.1 | 0 | 0 | 0 | 0 |
| `zod` | 4.3.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **255** | **49** | **564** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 18 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 241 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 28 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 241 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 30 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 15 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 8 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 20 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 6 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 20 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 4 | 2 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 16 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 19 | 0 | 15 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 20 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 29 | 0 | 0 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 15 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 31 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 25 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 34 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `nodemailer` 8.0.2 (rules cover 10.x).
- **No matching code.** The rules for `@tanstack/react-query`, `react-dom`, `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 107 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@chakra-ui/react`, `@commitlint/cli`, `@commitlint/config-conventional`, `@cronitorio/cronitor-rum`, `@emotion/react`, `@emotion/styled`, `@eslint/eslintrc`, `@floating-ui/react`, `@hcaptcha/react-hcaptcha`, `@headlessui/react`, `@liveblocks/client`, `@liveblocks/node`, `@liveblocks/react`, `@liveblocks/react-tiptap`, `@liveblocks/react-ui`, `@liveblocks/yjs`, `@mdi/react`, `@mui/material`, `@next-auth/supabase-adapter`, `@next/eslint-plugin-next`, `@radix-ui/react-avatar`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-direction`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-popover`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/themes`, `@supabase/ssr`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@tiptap/core`, `@tiptap/extension-highlight`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-list`, `@tiptap/extension-text-align`, `@tiptap/extension-typography`, `@tiptap/extension-youtube`, `@tiptap/extensions`, `@tiptap/pm`, `@tiptap/react`, `@types/lodash`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-is`, `@typescript-eslint/parser`, `@vercel/analytics`, `@vercel/speed-insights`, `autoprefixer`, `class-variance-authority`, `clsx`, `dayjs`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react-hooks`, `framer-motion`, `gsap`, `husky`, `iron-session`, `lodash`, `lucide-react`, `motion`, `nanoid`, `next-themes`, `node-vibrant`, `postcss`, `prettier`, `react-hot-toast`, `react-hotkeys-hook`, `react-icons`, `react-is`, `react-markdown`, `react-textarea-autosize`, `recharts`, `remark-cjk-friendly`, `remark-code-extra`, `remark-code-frontmatter`, `remark-emoji`, `remark-gemoji`, `remark-gfm`, `sass`, `server-only`, `shadcn`, `shiki`, `sonner`, `standard-version`, `subsink`, `superjson`, `tailwind-merge`, `three`, `tldraw`, `tw-animate-css`, `typescript`, `unified`, `uuid`, `y-protocols`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Paper1988/DoContrib.git
cd DoContrib
git checkout efc6b679679443a22fa41a8c72b5b5544324de38
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
