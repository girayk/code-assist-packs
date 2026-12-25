# AyseKedikoglu/OnlineLibraryProjectt

The scan reported no problems. 13 of the 503 checks stayed open.

| | |
|---|---|
| Project | [AyseKedikoglu/OnlineLibraryProjectt](https://github.com/AyseKedikoglu/OnlineLibraryProjectt) |
| Commit | [`02a86bf`](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/tree/02a86bf293890c34400dc8d9309254c4624f1eea) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 62 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 503 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 18 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 472 | The rule does not concern this place or the installed version |
| **Total** | **503** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [AyseKedikoglu__OnlineLibraryProjectt.csv](AyseKedikoglu__OnlineLibraryProjectt.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 11 | Usually a project-wide gap, listed below, keeps these checks open. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **13** | |

The scan also recorded these project-wide gaps:

- Syntax error TS1003 ([src/app/admin/books/page.tsx:120](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L120))
- Syntax error TS1005 ([src/app/admin/books/page.tsx:207](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L207))
- Syntax error TS1381 ([src/app/admin/books/page.tsx:207](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L207))
- Syntax error TS17008 ([src/app/admin/books/page.tsx:79](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L79))
- Syntax error TS17008 ([src/app/admin/books/page.tsx:80](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L80))
- Syntax error TS17008 ([src/app/admin/books/page.tsx:97](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L97))
- Syntax error TS17008 ([src/app/admin/books/page.tsx:99](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L99))

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [src/app/admin/books/page.tsx:6](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L6) | - |
| 2 | `NEXT-CACHE-001` | [src/app/admin/books/page.tsx:6](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L6) | - |
| 3 | `NEXT-CLIENT-001` | [src/app/admin/books/page.tsx:1](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L1) | - |
| 4 | `NEXT-CLIENT-001` | [src/app/admin/books/page.tsx:1](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L1) | - |
| 5 | `NEXT-FETCH-001` | [src/app/admin/books/page.tsx:1](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L1) | - |
| 6 | `NEXT-META-001` | [src/app/admin/books/page.tsx:1](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L1) | - |
| 7 | `NEXT-RSC-001` | [src/app/admin/books/page.tsx:1](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L1) | - |
| 8 | `NEXT-RUNTIME-002` | [src/app/admin/books/page.tsx:1](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L1) | - |
| 9 | `NEXT-SCRIPT-001` | [src/app/admin/books/page.tsx:1](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L1) | - |
| 10 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 11 | `NEXTAUTH-003` | [src/middleware.ts:6](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/middleware.ts#L6) | Cannot verify next-auth/jwt#getToken req |
| 12 | `REACT-016` | [src/app/admin/books/page.tsx:17](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L17) | - |
| 13 | `REACT-018` | [src/app/admin/books/page.tsx:17](https://github.com/AyseKedikoglu/OnlineLibraryProjectt/blob/02a86bf293890c34400dc8d9309254c4624f1eea/src/app/admin/books/page.tsx#L17) | - |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 14.1.0 | 0 | 0 | 9 | 427 |
| `react` | 18.3.1 | 0 | 0 | 2 | 31 |
| `next-auth` | 4.24.11 | 0 | 18 | 2 | 0 |
| `@prisma/client` | 6.9.0 | 0 | 0 | 0 | 14 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **18** | **13** | **472** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 1 | 68 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 0 | 31 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 1 | 68 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 2 | 28 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 1 | 14 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 0 | 12 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 0 | 26 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 26 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 0 | 1 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 0 | 26 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 1 | 14 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 1 | 34 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 26 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 1 | 31 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 1 | 13 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 17 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 2 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 2 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 2 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 2 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 2 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 2 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 2 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 11 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 1 | 10 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 1 | 10 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.9.0 (rules cover 7.x), `next` 14.1.0 (rules cover 16.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `tailwindcss` 3.4.3 (rules cover 4.x).
- **Compiled files.** 6 bundled or binary files were left out.
- **No rule pack.** 22 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/prisma-adapter`, `@radix-ui/react-label`, `@radix-ui/react-scroll-area`, `@radix-ui/react-slot`, `@types/bcrypt`, `@types/bcryptjs`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `bcrypt`, `bcryptjs`, `class-variance-authority`, `clsx`, `lucide-react`, `postcss`, `prisma`, `react-hot-toast`, `sonner`, `tailwind-merge`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/AyseKedikoglu/OnlineLibraryProjectt.git
cd OnlineLibraryProjectt
git checkout 02a86bf293890c34400dc8d9309254c4624f1eea
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
