# ZhminkoRoman/Hobby-Hub

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [ZhminkoRoman/Hobby-Hub](https://github.com/ZhminkoRoman/Hobby-Hub) |
| Commit | [`2a51c6c`](https://github.com/ZhminkoRoman/Hobby-Hub/tree/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 45 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 297 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 90 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 195 | The rule does not concern this place or the installed version |
| **Total** | **297** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ZhminkoRoman__Hobby-Hub.csv](ZhminkoRoman__Hobby-Hub.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `NEXT-HANDLER-001`, 1 place

| | |
|---|---|
| Rule | `NEXT-HANDLER-001` ([source](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `next` 15.0.0-rc.0 |
| Review | Confirmed by reading the code |

**Problem.** Unsupported result for GET.

**Fix.** Return a Response or NextResponse from the handler.

<details>
<summary>The place</summary>

- [src/app/api/auth/signin/route.ts:3](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/api/auth/signin/route.ts#L3)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| An export or result cannot be read | 2 | Another function builds it. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/(dashboard)/hobbies/page.tsx:1](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/%28dashboard%29/hobbies/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/profile/page.tsx:1](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/profile/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:2](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/api/auth/%5B...nextauth%5D/route.ts#L2) | Unresolved entry GET |
| 4 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:2](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/api/auth/%5B...nextauth%5D/route.ts#L2) | Unresolved entry POST |
| 5 | `NEXT-IMAGE-001` | [src/app/\_components/EventCard.tsx:50](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/_components/EventCard.tsx#L50) | Cannot verify next/image#default width, height |
| 6 | `NEXT-IMAGE-001` | [src/app/\_components/EventCard.tsx:59](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/_components/EventCard.tsx#L59) | Cannot verify next/image#default width, height |
| 7 | `NEXT-IMAGE-001` | [src/app/\_components/EventCardExpanded.tsx:33](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/_components/EventCardExpanded.tsx#L33) | Cannot verify next/image#default width, height |
| 8 | `NEXT-IMAGE-001` | [src/app/profile/page.tsx:23](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/profile/page.tsx#L23) | Cannot verify next/image#default width, height |
| 9 | `NEXT-LINK-001` | [src/app/\_components/NavMenu.tsx:47](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/_components/NavMenu.tsx#L47) | Cannot verify next/link#default href, as |
| 10 | `NEXT-RSC-001` | [src/app/(dashboard)/hobbies/page.tsx:1](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/%28dashboard%29/hobbies/page.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-RSC-001` | [src/app/profile/page.tsx:1](https://github.com/ZhminkoRoman/Hobby-Hub/blob/2a51c6c016ff27b23d7f92a4f890d1d29b4ec650/src/app/profile/page.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.0.0-rc.0 | 1 | 78 | 11 | 166 |
| `@prisma/client` | 5.18.0 | 0 | 0 | 0 | 21 |
| `react` | 19.0.0-rc-4f604941-20240830 | 0 | 12 | 0 | 0 |
| `zod` | 3.23.8 | 0 | 0 | 0 | 7 |
| `next-auth` | 5.0.0-beta.19 | 0 | 0 | 0 | 1 |
| `graphql` | 16.9.0 | 0 | 0 | 0 | 0 |
| `jsonwebtoken` | 9.0.2 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.0.0-rc-4f604941-20240830 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.10 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **90** | **11** | **195** |

<details>
<summary>Results by rule (43 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 7 | 0 | 49 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 10 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 56 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 20 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 8 | 2 | 1 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 3 |
| [`NEXT-FILE-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L163-L167) | 0 | 1 | 0 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 6 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 7 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 1 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 4 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 1 | 1 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 11 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 21 | 2 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 13 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 3 | 0 | 7 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 3 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 3 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 3 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 3 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 3 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 3 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 3 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 4 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 5 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.18.0 (rules cover 7.x), `graphql` 16.9.0 (rules cover 17.x), `next-auth` 5.0.0-beta.19 (rules cover 4.x), `tailwindcss` 3.4.10 (rules cover 4.x), `zod` 3.23.8 (rules cover 4.x).
- **No matching code.** The rules for `jsonwebtoken`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/prisma-adapter`, `@commitlint/cli`, `@types/bcrypt`, `@types/crypto-js`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `bcrypt`, `crypto-js`, `eslint`, `eslint-config-next`, `graphql-yoga`, `postcss`, `prisma`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ZhminkoRoman/Hobby-Hub.git
cd Hobby-Hub
git checkout 2a51c6c016ff27b23d7f92a4f890d1d29b4ec650
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
