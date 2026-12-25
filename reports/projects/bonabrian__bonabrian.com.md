# bonabrian/bonabrian.com

The scan reported no problems. 40 of the 168 checks stayed open.

| | |
|---|---|
| Project | [bonabrian/bonabrian.com](https://github.com/bonabrian/bonabrian.com), "Bona Brian Siagian's portfolio website." |
| Commit | [`b821361`](https://github.com/bonabrian/bonabrian.com/tree/b8213615cb1ff8b9766deb0a662320d90ea80167) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 214 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 168 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 96 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 32 | The rule does not concern this place or the installed version |
| **Total** | **168** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bonabrian__bonabrian.com.csv](bonabrian__bonabrian.com.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 32 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 6 | For example, a function builds the configuration. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [features/guestbook/components/timestamp.tsx:33](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/guestbook/components/timestamp.tsx#L33) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [lib/utils.ts:11](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/lib/utils.ts#L11) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-009` | [lib/utils.ts:11](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/lib/utils.ts#L11) | Unresolved argument of date-fns#parseISO |
| 4 | `DATEFNS-015` | [features/dashboard/components/coding-insights.tsx:34](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/dashboard/components/coding-insights.tsx#L34) | A condition decides whether date-fns#formatDistanceToNow runs |
| 5 | `NEXT-CONFIG-001` | [next.config.ts:1](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/next.config.ts#L1) | Unresolved configuration field pageExtensions |
| 6 | `NEXT-CONFIG-002` | [next.config.ts:1](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/next.config.ts#L1) | Unresolved configuration field distDir |
| 7 | `NEXT-CONFIG-003` | [next.config.ts:1](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/next.config.ts#L1) | Unresolved configuration field basePath |
| 8 | `NEXT-IMAGE-001` | [app/about/page.tsx:29](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/app/about/page.tsx#L29) | Cannot verify next/image#default width, height |
| 9 | `NEXT-IMAGE-001` | [components/blur-image.tsx:37](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/components/blur-image.tsx#L37) | Cannot verify next/image#default width, height |
| 10 | `NEXT-IMAGE-001` | [features/content/components/emoji-reaction.tsx:102](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/content/components/emoji-reaction.tsx#L102) | Cannot verify next/image#default width, height |
| 11 | `NEXT-IMAGE-001` | [features/content/components/emoji-reaction.tsx:114](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/content/components/emoji-reaction.tsx#L114) | Cannot verify next/image#default width, height |
| 12 | `NEXT-IMAGE-001` | [features/content/components/mdx/apps-grid.tsx:26](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/content/components/mdx/apps-grid.tsx#L26) | Cannot verify next/image#default width, height |
| 13 | `NEXT-IMAGE-001` | [features/content/components/mdx/image-comparison.tsx:80](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/content/components/mdx/image-comparison.tsx#L80) | Cannot verify next/image#default width, height |
| 14 | `NEXT-IMAGE-001` | [features/content/components/mdx/workstation.tsx:23](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/content/components/mdx/workstation.tsx#L23) | Cannot verify next/image#default width, height |
| 15 | `NEXT-IMAGE-001` | [features/endorsements/components/endorsements.tsx:36](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/endorsements/components/endorsements.tsx#L36) | Cannot verify next/image#default width, height |
| 16 | `NEXT-IMAGE-001` | [features/endorsements/components/skill-card.tsx:182](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/endorsements/components/skill-card.tsx#L182) | Cannot verify next/image#default width, height |
| 17 | `NEXT-IMAGE-001` | [features/endorsements/components/skill-card.tsx:218](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/endorsements/components/skill-card.tsx#L218) | Cannot verify next/image#default width, height |
| 18 | `NEXT-IMAGE-001` | [features/guestbook/components/guestbook-entry.tsx:76](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/guestbook/components/guestbook-entry.tsx#L76) | Cannot verify next/image#default width, height |
| 19 | `NEXT-IMAGE-001` | [features/now-playing/components/now-playing-bar.tsx:55](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/now-playing/components/now-playing-bar.tsx#L55) | Cannot verify next/image#default width, height |
| 20 | `NEXT-IMAGE-001` | [features/now-playing/components/now-playing-bar.tsx:83](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/now-playing/components/now-playing-bar.tsx#L83) | Cannot verify next/image#default width, height |
| 21 | `NEXT-IMAGE-001` | [features/now-playing/components/now-playing-card.tsx:41](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/now-playing/components/now-playing-card.tsx#L41) | Cannot verify next/image#default width, height |
| 22 | `NEXT-IMAGE-001` | [features/posts/components/post-card.tsx:45](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/posts/components/post-card.tsx#L45) | Cannot verify next/image#default width, height |
| 23 | `NEXT-IMAGE-001` | [features/posts/components/post-thumbnail.tsx:22](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/posts/components/post-thumbnail.tsx#L22) | Cannot verify next/image#default width, height |
| 24 | `NEXT-IMAGE-001` | [features/projects/components/project-card.tsx:57](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/projects/components/project-card.tsx#L57) | Cannot verify next/image#default width, height |
| 25 | `NEXT-IMAGE-001` | [features/resume/components/career-journey.tsx:72](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/resume/components/career-journey.tsx#L72) | Cannot verify next/image#default width, height |
| 26 | `NEXT-LINK-001` | [components/link.tsx:31](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/components/link.tsx#L31) | Cannot verify next/link#default href, as |
| 27 | `NEXT-LINK-001` | [features/content/components/back-button.tsx:21](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/content/components/back-button.tsx#L21) | Cannot verify next/link#default href, as |
| 28 | `NEXT-LINK-001` | [features/content/components/mdx/anchor.tsx:31](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/content/components/mdx/anchor.tsx#L31) | Cannot verify next/link#default href, as |
| 29 | `NEXT-LINK-001` | [features/content/components/share-button.tsx:34](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/content/components/share-button.tsx#L34) | Cannot verify next/link#default href, as |
| 30 | `NEXT-LINK-001` | [features/dashboard/components/github-insights.tsx:40](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/dashboard/components/github-insights.tsx#L40) | Cannot verify next/link#default href, as |
| 31 | `NEXT-LINK-001` | [features/home/components/hero.tsx:48](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/home/components/hero.tsx#L48) | Cannot verify next/link#default href, as |
| 32 | `NEXT-LINK-001` | [features/posts/components/latest-posts.tsx:72](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/posts/components/latest-posts.tsx#L72) | Cannot verify next/link#default href, as |
| 33 | `NEXT-LINK-001` | [features/projects/components/highlighted-projects.tsx:72](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/projects/components/highlighted-projects.tsx#L72) | Cannot verify next/link#default href, as |
| 34 | `NEXT-LINK-001` | [features/projects/components/project-card.tsx:54](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/projects/components/project-card.tsx#L54) | Cannot verify next/link#default href, as |
| 35 | `NEXT-LINK-001` | [features/resume/components/career-journey.tsx:85](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/resume/components/career-journey.tsx#L85) | Cannot verify next/link#default href, as |
| 36 | `NEXT-LOCALE-001` | [next.config.ts:1](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/next.config.ts#L1) | Unresolved configuration combination |
| 37 | `NEXT-TARGET-001` | [next.config.ts:1](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/next.config.ts#L1) | Unresolved configuration field target |
| 38 | `NEXT-WORKSPACE-001` | [next.config.ts:1](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/next.config.ts#L1) | Unresolved configuration field transpilePackages |
| 39 | `NEXTAUTH-002` | [app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Cannot verify next-auth#default providers |
| 40 | `REACT-002` | [features/projects/components/project-card.tsx:79](https://github.com/bonabrian/bonabrian.com/blob/b8213615cb1ff8b9766deb0a662320d90ea80167/features/projects/components/project-card.tsx#L79) | Unresolved argument of react#cloneElement |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.0.0 | 0 | 83 | 1 | 0 |
| `next` | 15.2.4 | 0 | 7 | 34 | 3 |
| `zod` | 3.24.2 | 0 | 0 | 0 | 22 |
| `@prisma/client` | 6.5.0 | 0 | 0 | 0 | 7 |
| `date-fns` | 4.1.0 | 0 | 2 | 4 | 0 |
| `next-auth` | 4.24.11 | 0 | 4 | 1 | 0 |
| `react-dom` | 19.0.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.0.15 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **96** | **40** | **32** |

<details>
<summary>Results by rule (33 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 2 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-015`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/formatDistance/index.ts#L100-L112) | 0 | 2 | 1 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 1 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 18 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 6 | 10 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 4 | 0 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 17 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 21 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 8 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 34 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 1 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 1 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 19 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 6.5.0 (rules cover 7.x), `zod` 3.24.2 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 68 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@commitlint/cli`, `@commitlint/config-conventional`, `@content-collections/core`, `@content-collections/mdx`, `@content-collections/next`, `@emotion/is-prop-valid`, `@eslint/eslintrc`, `@million/lint`, `@next-auth/prisma-adapter`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@sentry/nextjs`, `@shikijs/rehype`, `@shikijs/transformers`, `@svgr/webpack`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/remove-markdown`, `@types/rss`, `@typescript-eslint/eslint-plugin`, `@vercel/analytics`, `class-variance-authority`, `clsx`, `cmdk`, `cross-env`, `cssnano`, `date-fns-tz`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-simple-import-sort`, `eslint-plugin-unused-imports`, `file-loader`, `framer-motion`, `husky`, `lint-staged`, `lucide-react`, `next-themes`, `plaiceholder`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `react-medium-image-zoom`, `reading-time`, `rehype-accessible-emojis`, `remark-gfm`, `remove-markdown`, `rimraf`, `rss`, `sharp`, `shiki`, `swr`, `tailwind-merge`, `tailwindcss-animate`, `typescript`, `unified`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bonabrian/bonabrian.com.git
cd bonabrian.com
git checkout b8213615cb1ff8b9766deb0a662320d90ea80167
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
