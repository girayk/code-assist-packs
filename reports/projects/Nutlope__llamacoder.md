# Nutlope/llamacoder

The scan reported no problems. 29 of the 816 checks stayed open.

| | |
|---|---|
| Project | [Nutlope/llamacoder](https://github.com/Nutlope/llamacoder) |
| Commit | [`5d57b70`](https://github.com/Nutlope/llamacoder/tree/5d57b706208d1de6718853e3b18c66e97cda420c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 213 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 816 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 184 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 603 | The rule does not concern this place or the installed version |
| **Total** | **816** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Nutlope__llamacoder.csv](Nutlope__llamacoder.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 6 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The code may not run | 2 | It depends on a condition that the source does not settle. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AWS-S3-004` | [lib/image-verification.ts:26](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/lib/image-verification.ts#L26) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 2 | `AWS-S3-004` | [lib/image-verification.ts:52](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/lib/image-verification.ts#L52) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Bucket |
| 3 | `AWS-S3-004` | [lib/s3-image-storage.ts:27](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/lib/s3-image-storage.ts#L27) | Cannot verify @aws-sdk/client-s3#PutObjectCommand Bucket |
| 4 | `AWS-S3-004` | [lib/s3-image-storage.ts:62](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/lib/s3-image-storage.ts#L62) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Bucket |
| 5 | `AWS-S3-004` | [lib/s3-image-storage.ts:81](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/lib/s3-image-storage.ts#L81) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Bucket |
| 6 | `AWS-S3-005` | [lib/image-verification.ts:26](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/lib/image-verification.ts#L26) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 7 | `AWS-S3-005` | [lib/image-verification.ts:52](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/lib/image-verification.ts#L52) | Cannot verify @aws-sdk/client-s3#DeleteObjectCommand Key |
| 8 | `AWS-S3-005` | [lib/s3-image-storage.ts:62](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/lib/s3-image-storage.ts#L62) | Cannot verify @aws-sdk/client-s3#HeadObjectCommand Key |
| 9 | `AWS-S3-005` | [lib/s3-image-storage.ts:81](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/lib/s3-image-storage.ts#L81) | Cannot verify @aws-sdk/client-s3#GetObjectCommand Key |
| 10 | `NEXT-ACTION-001` | [components/syntax-highlighter.tsx:7](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/components/syntax-highlighter.tsx#L7) | Conditional module reachability |
| 11 | `NEXT-CACHE-001` | [components/syntax-highlighter.tsx:7](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/components/syntax-highlighter.tsx#L7) | Conditional module reachability |
| 12 | `NEXT-FETCH-001` | [app/share/v2/\[messageId\]/page.tsx:1](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/share/v2/%5BmessageId%5D/page.tsx#L1) | Unresolved nested view calls |
| 13 | `NEXT-HANDLER-001` | [app/api/create-chat/route.ts:19](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/create-chat/route.ts#L19) | Unresolved result flow for POST |
| 14 | `NEXT-HANDLER-001` | [app/api/generate-chat-title/route.ts:23](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/generate-chat-title/route.ts#L23) | Unresolved result flow for POST |
| 15 | `NEXT-HANDLER-001` | [app/api/get-next-completion-stream-promise/route.ts:48](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/get-next-completion-stream-promise/route.ts#L48) | Unresolved result flow for POST |
| 16 | `NEXT-HANDLER-001` | [app/api/og/route.tsx:6](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/og/route.tsx#L6) | Unresolved result flow for GET |
| 17 | `NEXT-HANDLER-001` | [app/api/s3-upload/complete/route.ts:9](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/s3-upload/complete/route.ts#L9) | Unresolved result flow for POST |
| 18 | `NEXT-HANDLER-001` | [app/api/s3-upload/route.ts:7](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/s3-upload/route.ts#L7) | Unresolved result flow for POST |
| 19 | `NEXT-IMAGE-001` | [app/(main)/page.tsx:12](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/%28main%29/page.tsx#L12) | Cannot verify next/image#default width, height |
| 20 | `NEXT-ISR-001` | [app/api/create-chat/route.ts:19](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/create-chat/route.ts#L19) | Unsupported invocation path |
| 21 | `NEXT-ISR-001` | [app/api/generate-chat-title/route.ts:23](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/generate-chat-title/route.ts#L23) | Unsupported invocation path |
| 22 | `NEXT-ISR-001` | [app/api/get-next-completion-stream-promise/route.ts:48](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/get-next-completion-stream-promise/route.ts#L48) | Unsupported invocation path |
| 23 | `NEXT-ISR-001` | [app/api/og/route.tsx:6](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/og/route.tsx#L6) | Unresolved invocation target |
| 24 | `NEXT-ISR-001` | [app/api/s3-upload/complete/route.ts:9](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/s3-upload/complete/route.ts#L9) | Unsupported invocation path |
| 25 | `NEXT-ISR-001` | [app/api/s3-upload/route.ts:7](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/api/s3-upload/route.ts#L7) | Unsupported invocation path |
| 26 | `NEXT-LAYOUT-001` | [app/layout.tsx:1](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/layout.tsx#L1) | Opaque document markup |
| 27 | `NEXT-LINK-001` | [components/new-link.tsx:40](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/components/new-link.tsx#L40) | Cannot verify next/link#default href, as |
| 28 | `NEXT-RSC-001` | [app/share/v2/\[messageId\]/page.tsx:1](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/share/v2/%5BmessageId%5D/page.tsx#L1) | Unresolved nested view calls |
| 29 | `REACT-009` | [app/(main)/chats/\[id\]/page.client.tsx:372](https://github.com/Nutlope/llamacoder/blob/5d57b706208d1de6718853e3b18c66e97cda420c/app/%28main%29/chats/%5Bid%5D/page.client.tsx#L372) | A condition decides whether react#startTransition runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.8 | 0 | 97 | 19 | 576 |
| `react` | 19.2.9 | 0 | 78 | 1 | 0 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 19 |
| `@aws-sdk/client-s3` | 3.1094.0 | 0 | 2 | 9 | 1 |
| `@prisma/client` | 6.5.0 | 0 | 0 | 0 | 7 |
| `playwright` | 1.61.1 | 0 | 7 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.9 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **184** | **29** | **603** |

<details>
<summary>Results by rule (59 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AWS-S3-004`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/packages-internal/middleware-sdk-s3/src/submodules/s3/protocol/S3RestXmlProtocol.ts#L12-L50) | 0 | 0 | 5 | 0 |
| [`AWS-S3-005`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/clients/client-s3/src/schemas/schemas_0.ts#L2033-L2037) | 0 | 1 | 4 | 0 |
| [`AWS-S3-007`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/UPGRADING.md#L17-L235) | 0 | 1 | 0 | 0 |
| [`AWS-S3-008`](https://github.com/aws/aws-sdk-js-v3/blob/4b5fe0f13db3f04d6fb8f042c0e32ba7ba21d5ae/supplemental-docs/CLIENTS.md#L504-L506) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 3 | 1 | 258 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 11 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 1 | 261 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 18 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 1 | 0 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-HEADER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L111-L135) | 0 | 5 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 6 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 3 | 1 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 9 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-REWRITE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/lib/load-custom-routes.ts#L290-L313) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 51 | 1 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 15 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 8 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PLAYWRIGHT-005`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/src/client/frame.ts#L536-L541) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-007`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/docs/src/release-notes-js.md#L1182-L1182) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 2 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 3 | 1 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 4 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 22 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 30 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 7 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 1 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 10 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.5.0 (rules cover 7.x), `tailwindcss` 3.4.17 (rules cover 4.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `date-fns`, `react-dom` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `date-fns`, `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@aws-sdk/s3-request-presigner`, `@babel/runtime`, `@base-ui/react`, `@base-ui/utils`, `@conform-to/zod`, `@date-fns/tz`, `@floating-ui/react-dom`, `@floating-ui/utils`, `@headlessui/react`, `@monaco-editor/react`, `@neondatabase/serverless`, `@prisma/adapter-neon`, `@shadcn/react`, `@tailwindcss/browser`, `@tailwindcss/typography`, `@types/node`, `@types/react`, `@types/react-dom`, `@vercel/og`, `braintrust`, `class-variance-authority`, `clsx`, `cmdk`, `dedent`, `embla-carousel-react`, `esbuild`, `esbuild-wasm`, `framer-motion`, `input-otp`, `jszip`, `lucide-react`, `next-plausible`, `next-themes`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `react-day-picker`, `react-resizable-panels`, `recharts`, `shadcn`, `sharp`, `shiki`, `sonner`, `streamdown`, `tailwind-merge`, `tailwindcss-animate`, `tailwindcss-v4`, `together-ai`, `tsx`, `tw-animate-css`, `typescript`, `use-stick-to-bottom`, `use-sync-external-store`, `vaul`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Nutlope/llamacoder.git
cd llamacoder
git checkout 5d57b706208d1de6718853e3b18c66e97cda420c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
