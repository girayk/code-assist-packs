# chiragverma11/askdit

The scan reported no problems. 35 of the 1,756 checks stayed open.

| | |
|---|---|
| Project | [chiragverma11/askdit](https://github.com/chiragverma11/askdit) |
| Commit | [`c923962`](https://github.com/chiragverma11/askdit/tree/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 196 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,756 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 461 | The code follows the rule |
| Open | 35 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,260 | The rule does not concern this place or the installed version |
| **Total** | **1,756** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chiragverma11__askdit.csv](chiragverma11__askdit.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 10 | It comes from other components or from a condition. |
| An export or result cannot be read | 7 | Another function builds it. |
| The call cannot be followed | 1 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **35** | |

<details>
<summary>All 35 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/r/\[slug\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/r/\[slug\]/post/\[postId\]/comment/\[commentId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/comment/%5BcommentId%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/r/\[slug\]/post/\[postId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/u/\[username\]/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/layout.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 7 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 8 | `NEXT-HANDLER-001` | [src/app/api/imagekit/authparameters/route.ts:18](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/imagekit/authparameters/route.ts#L18) | Unresolved result flow for GET |
| 9 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:8](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/trpc/%5Btrpc%5D/route.ts#L8) | Unresolved result for GET |
| 10 | `NEXT-HANDLER-001` | [src/app/api/trpc/\[trpc\]/route.ts:8](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/trpc/%5Btrpc%5D/route.ts#L8) | Unresolved result for POST |
| 11 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry GET |
| 12 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Unresolved entry POST |
| 13 | `NEXT-ISR-001` | [src/app/api/imagekit/authparameters/route.ts:18](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/imagekit/authparameters/route.ts#L18) | Unsupported invocation path |
| 14 | `NEXT-LINK-001` | [src/components/AsideBar.tsx:81](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/AsideBar.tsx#L81) | Cannot verify next/link#default href, as |
| 15 | `NEXT-LINK-001` | [src/components/AuthLink.tsx:27](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/AuthLink.tsx#L27) | Cannot verify next/link#default href, as |
| 16 | `NEXT-LINK-001` | [src/components/CreatePostButton.tsx:22](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/CreatePostButton.tsx#L22) | Cannot verify next/link#default href, as |
| 17 | `NEXT-LINK-001` | [src/components/HorizontalMenu.tsx:139](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/HorizontalMenu.tsx#L139) | Cannot verify next/link#default href, as |
| 18 | `NEXT-LINK-001` | [src/components/LinkPost.tsx:19](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/LinkPost.tsx#L19) | Cannot verify next/link#default href, as |
| 19 | `NEXT-LINK-001` | [src/components/LinkPost.tsx:76](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/LinkPost.tsx#L76) | Cannot verify next/link#default href, as |
| 20 | `NEXT-LINK-001` | [src/components/MediaPost.tsx:72](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/MediaPost.tsx#L72) | Cannot verify next/link#default href, as |
| 21 | `NEXT-LINK-001` | [src/components/MediaPost.tsx:105](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/MediaPost.tsx#L105) | Cannot verify next/link#default href, as |
| 22 | `NEXT-LINK-001` | [src/components/Post.tsx:254](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/Post.tsx#L254) | Cannot verify next/link#default href, as |
| 23 | `NEXT-LINK-001` | [src/components/Post.tsx:471](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/Post.tsx#L471) | Cannot verify next/link#default href, as |
| 24 | `NEXT-LINK-001` | [src/components/renderers/CustomImageRenderer.tsx:33](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/renderers/CustomImageRenderer.tsx#L33) | Cannot verify next/link#default href, as |
| 25 | `NEXT-LINK-001` | [src/components/renderers/CustomImageRenderer.tsx:62](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/renderers/CustomImageRenderer.tsx#L62) | Cannot verify next/link#default href, as |
| 26 | `NEXT-RSC-001` | [src/app/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/layout.tsx#L1) | Unresolved nested view calls |
| 27 | `NEXT-RSC-001` | [src/app/r/\[slug\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 28 | `NEXT-RSC-001` | [src/app/r/\[slug\]/post/\[postId\]/comment/\[commentId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/comment/%5BcommentId%5D/page.tsx#L1) | Unresolved nested view calls |
| 29 | `NEXT-RSC-001` | [src/app/r/\[slug\]/post/\[postId\]/page.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/r/%5Bslug%5D/post/%5BpostId%5D/page.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-RSC-001` | [src/app/u/\[username\]/layout.tsx:1](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/u/%5Busername%5D/layout.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 32 | `NEXTAUTH-003` | [src/proxy.ts:5](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/proxy.ts#L5) | Cannot verify next-auth/jwt#getToken req |
| 33 | `REACT-002` | [src/components/share/WebShare.tsx:100](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/share/WebShare.tsx#L100) | A condition decides whether react#cloneElement runs |
| 34 | `RHF-001` | [src/components/ui/Form.tsx:37](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/ui/Form.tsx#L37) | Cannot verify react-hook-form#Controller render |
| 35 | `RHF-010` | [src/components/ui/Form.tsx:37](https://github.com/chiragverma11/askdit/blob/c92396223a5cc0e1996aa9ff6fe519ecd0846fa1/src/components/ui/Form.tsx#L37) | Cannot verify react-hook-form#Controller name |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 235 | 30 | 941 |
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
| **Total** | | **0** | **461** | **35** | **1,260** |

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
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 27 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 402 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 54 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 22 | 5 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 11 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 13 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 2 | 3 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 54 | 12 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 27 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 87 | 5 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 30 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 26 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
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

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chiragverma11/askdit.git
cd askdit
git checkout c92396223a5cc0e1996aa9ff6fe519ecd0846fa1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
