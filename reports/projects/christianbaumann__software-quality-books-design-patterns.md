# christianbaumann/software-quality-books-design-patterns

The scan reported no problems. 25 of the 415 checks stayed open.

| | |
|---|---|
| Project | [christianbaumann/software-quality-books-design-patterns](https://github.com/christianbaumann/software-quality-books-design-patterns) |
| Commit | [`671d975`](https://github.com/christianbaumann/software-quality-books-design-patterns/tree/671d975f37e2b7e1e8bd30e03b140339594b16ba) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 91 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 415 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 137 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 253 | The rule does not concern this place or the installed version |
| **Total** | **415** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [christianbaumann__software-quality-books-design-patterns.csv](christianbaumann__software-quality-books-design-patterns.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 13 | Another function builds it. |
| The call cannot be followed | 9 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/profile/\[userId\]/page.tsx:1](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/profile/%5BuserId%5D/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Unresolved entry GET |
| 3 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Unresolved entry POST |
| 4 | `NEXT-HANDLER-001` | [src/app/api/auth/register/route.ts:6](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/auth/register/route.ts#L6) | Unresolved result flow for POST |
| 5 | `NEXT-HANDLER-001` | [src/app/api/books/\[id\]/reviews/route.ts:20](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/%5Bid%5D/reviews/route.ts#L20) | Unresolved result flow for GET |
| 6 | `NEXT-HANDLER-001` | [src/app/api/books/\[id\]/reviews/route.ts:57](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/%5Bid%5D/reviews/route.ts#L57) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/books/\[id\]/route.ts:10](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/%5Bid%5D/route.ts#L10) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [src/app/api/books/\[id\]/route.ts:37](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/%5Bid%5D/route.ts#L37) | Unresolved result flow for PUT |
| 9 | `NEXT-HANDLER-001` | [src/app/api/books/\[id\]/route.ts:101](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/%5Bid%5D/route.ts#L101) | Unresolved result flow for DELETE |
| 10 | `NEXT-HANDLER-001` | [src/app/api/books/route.ts:12](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/route.ts#L12) | Unresolved result flow for GET |
| 11 | `NEXT-HANDLER-001` | [src/app/api/books/route.ts:29](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/route.ts#L29) | Unresolved result flow for POST |
| 12 | `NEXT-HANDLER-001` | [src/app/api/profile/route.ts:10](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/profile/route.ts#L10) | Unresolved result flow for PATCH |
| 13 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Unresolved entry GET |
| 14 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:8](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/auth/%5B...nextauth%5D/route.ts#L8) | Unresolved entry POST |
| 15 | `NEXT-ISR-001` | [src/app/api/auth/register/route.ts:6](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/auth/register/route.ts#L6) | Unsupported invocation path |
| 16 | `NEXT-ISR-001` | [src/app/api/books/\[id\]/reviews/route.ts:20](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/%5Bid%5D/reviews/route.ts#L20) | Unsupported invocation path |
| 17 | `NEXT-ISR-001` | [src/app/api/books/\[id\]/reviews/route.ts:57](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/%5Bid%5D/reviews/route.ts#L57) | Unsupported invocation path |
| 18 | `NEXT-ISR-001` | [src/app/api/books/\[id\]/route.ts:10](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/%5Bid%5D/route.ts#L10) | Unsupported invocation path |
| 19 | `NEXT-ISR-001` | [src/app/api/books/\[id\]/route.ts:37](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/%5Bid%5D/route.ts#L37) | Unresolved invocation target |
| 20 | `NEXT-ISR-001` | [src/app/api/books/\[id\]/route.ts:101](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/%5Bid%5D/route.ts#L101) | Unresolved invocation target |
| 21 | `NEXT-ISR-001` | [src/app/api/books/route.ts:12](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/route.ts#L12) | Unsupported invocation path |
| 22 | `NEXT-ISR-001` | [src/app/api/books/route.ts:29](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/books/route.ts#L29) | Unresolved invocation target |
| 23 | `NEXT-ISR-001` | [src/app/api/profile/route.ts:10](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/profile/route.ts#L10) | Unsupported invocation path |
| 24 | `NEXT-RSC-001` | [src/app/profile/\[userId\]/page.tsx:1](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/profile/%5BuserId%5D/page.tsx#L1) | Unresolved nested view calls |
| 25 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:6](https://github.com/christianbaumann/software-quality-books-design-patterns/blob/671d975f37e2b7e1e8bd30e03b140339594b16ba/src/app/api/auth/%5B...nextauth%5D/route.ts#L6) | Cannot verify next-auth/next#default providers |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.0.1 | 0 | 91 | 24 | 237 |
| `zod` | 4.1.12 | 0 | 21 | 0 | 0 |
| `@prisma/client` | 6.18.0 | 0 | 0 | 0 | 14 |
| `react` | 19.2.0 | 0 | 10 | 0 | 0 |
| `@testing-library/react` | 16.3.0 | 0 | 6 | 0 | 2 |
| `next-auth` | 4.24.13 | 0 | 7 | 1 | 0 |
| `zustand` | 5.0.8 | 0 | 2 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **137** | **25** | **253** |

<details>
<summary>Results by rule (48 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 85 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 14 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 85 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 1 | 5 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 7 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 5 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 11 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 11 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 17 | 0 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 7 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 9 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 22 | 1 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 11 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 15 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 8 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 7 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 2 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 2 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 16 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.18.0 (rules cover 7.x).
- **No matching code.** The rules for `@testing-library/user-event`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/core`, `@auth/prisma-adapter`, `@faker-js/faker`, `@jest/globals`, `@pact-foundation/pact`, `@playwright/test`, `@tailwindcss/postcss`, `@testing-library/jest-dom`, `@types/bcryptjs`, `@types/jest`, `@types/node`, `@types/node-fetch`, `@types/react`, `@types/react-dom`, `@types/supertest`, `@typescript-eslint/eslint-plugin`, `autoprefixer`, `bcryptjs`, `dotenv-cli`, `eslint`, `eslint-config-next`, `husky`, `jest`, `jest-environment-jsdom`, `node-fetch`, `node-mocks-http`, `postcss`, `prisma`, `ts-node`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/christianbaumann/software-quality-books-design-patterns.git
cd software-quality-books-design-patterns
git checkout 671d975f37e2b7e1e8bd30e03b140339594b16ba
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
