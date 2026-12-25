# mbifulco/blog

The scan reported no problems. 29 of the 1,114 checks stayed open.

| | |
|---|---|
| Project | [mbifulco/blog](https://github.com/mbifulco/blog), "Just a place for me to put it all out into the world - mikebifulco.com" |
| Commit | [`b16b32a`](https://github.com/mbifulco/blog/tree/b16b32a543518aac74ed77c0228e4ee933432dff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 324 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,114 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 962 | The code follows the rule |
| Open | 29 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 123 | The rule does not concern this place or the installed version |
| **Total** | **1,114** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [mbifulco__blog.csv](mbifulco__blog.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 12 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 7 | For example, a function builds the configuration. |
| **Total** | **29** | |

<details>
<summary>All 29 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/components/PublishDate/PublishDate.tsx:20](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/components/PublishDate/PublishDate.tsx#L20) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/utils/format-date.ts:16](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/format-date.ts#L16) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-009` | [scripts/sync-newsletter-to-resend.ts:69](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/scripts/sync-newsletter-to-resend.ts#L69) | A condition decides whether date-fns#parseISO runs |
| 4 | `DATEFNS-009` | [scripts/sync-newsletter-to-resend.ts:75](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/scripts/sync-newsletter-to-resend.ts#L75) | A condition decides whether date-fns#parseISO runs |
| 5 | `NEXT-CONFIG-001` | [next.config.mjs:1](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 6 | `NEXT-CONFIG-002` | [next.config.mjs:1](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/next.config.mjs#L1) | Unresolved configuration field distDir |
| 7 | `NEXT-CONFIG-003` | [next.config.mjs:1](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/next.config.mjs#L1) | Unresolved configuration field basePath |
| 8 | `NEXT-EXPORT-001` | [next.config.mjs:1](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/next.config.mjs#L1) | Unresolved configuration combination |
| 9 | `NEXT-IMAGE-001` | [src/components/webmentionMetadata.tsx:37](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/components/webmentionMetadata.tsx#L37) | Cannot verify next/image#default width, height |
| 10 | `NEXT-LINK-001` | [src/components/Link/Link.tsx:11](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/components/Link/Link.tsx#L11) | Cannot verify next/link#default href, as |
| 11 | `NEXT-LOCALE-001` | [next.config.mjs:1](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/next.config.mjs#L1) | Unresolved configuration combination |
| 12 | `NEXT-TARGET-001` | [next.config.mjs:1](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/next.config.mjs#L1) | Unresolved configuration field target |
| 13 | `NEXT-WORKSPACE-001` | [next.config.mjs:1](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/next.config.mjs#L1) | Unresolved configuration field transpilePackages |
| 14 | `RESEND-004` | [src/utils/resend.ts:19](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/resend.ts#L19) | Unresolved argument of resend#Resend |
| 15 | `RESEND-007` | [src/utils/resend.ts:251](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/resend.ts#L251) | Cannot verify resend#Resend id, email |
| 16 | `RESEND-007` | [src/utils/resend.ts:364](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/resend.ts#L364) | Cannot verify resend#Resend id, email |
| 17 | `RESEND-010` | [src/utils/resend.ts:382](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/resend.ts#L382) | Cannot verify resend#Resend segments, topics |
| 18 | `RESEND-010` | [src/utils/resend.ts:402](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/resend.ts#L402) | A condition decides whether resend#Resend runs |
| 19 | `TQ-QUERY-002` | [src/app/trpc-provider.tsx:18](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/app/trpc-provider.tsx#L18) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 20 | `TRPC-009` | [src/server/trpc.ts:10](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/server/trpc.ts#L10) | Cannot verify @trpc/server#initTRPC.context transformer |
| 21 | `TRPC-010` | [src/server/routers/mailingList.ts:199](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/server/routers/mailingList.ts#L199) | A condition decides whether @trpc/server#TRPCError runs |
| 22 | `TRPC-011` | [src/server/routers/mailingList.ts:199](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/server/routers/mailingList.ts#L199) | A condition decides whether @trpc/server#TRPCError runs |
| 23 | `TRPC-012` | [src/server/routers/mailingList.ts:199](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/server/routers/mailingList.ts#L199) | A condition decides whether @trpc/server#TRPCError runs |
| 24 | `ZOD-056` | [src/utils/env.ts:33](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/env.ts#L33) | A condition decides whether zod#z.string runs |
| 25 | `ZOD-056` | [src/utils/env.ts:34](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/env.ts#L34) | A condition decides whether zod#z.string runs |
| 26 | `ZOD-056` | [src/utils/env.ts:37](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/env.ts#L37) | A condition decides whether zod#z.string runs |
| 27 | `ZOD-056` | [src/utils/env.ts:38](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/env.ts#L38) | A condition decides whether zod#z.string runs |
| 28 | `ZOD-056` | [src/utils/env.ts:53](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/env.ts#L53) | A condition decides whether zod#z.string runs |
| 29 | `ZOD-056` | [src/utils/env.ts:54](https://github.com/mbifulco/blog/blob/b16b32a543518aac74ed77c0228e4ee933432dff/src/utils/env.ts#L54) | A condition decides whether zod#z.string runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 392 | 0 | 118 |
| `@testing-library/user-event` | 14.6.14 | 0 | 275 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 127 | 0 | 0 |
| `react` | 19.3.1 | 0 | 83 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 35 | 6 | 0 |
| `@trpc/server` | 11.36.5 | 0 | 20 | 4 | 0 |
| `next` | 16.5.0 | 0 | 4 | 9 | 4 |
| `resend` | 6.42.0 | 0 | 7 | 5 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `@tanstack/react-query` | 5.108.5 | 0 | 5 | 1 | 0 |
| `react-hook-form` | 7.92.0 | 0 | 6 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 1 | 4 | 0 |
| `vite` | 8.4.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **962** | **29** | **123** |

<details>
<summary>Results by rule (80 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 2 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 2 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-FONT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/font.mdx#L99-L111) | 0 | 4 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 1 | 3 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 0 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 33 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 23 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 24 | 0 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-002`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/emails/emails.ts#L52-L76) | 0 | 3 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`RESEND-005`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/common/utils/parse-email-to-api-options.ts#L41-L64) | 0 | 3 | 0 | 0 |
| [`RESEND-007`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L133-L167) | 0 | 0 | 2 | 0 |
| [`RESEND-010`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/contacts/contacts.ts#L61-L92) | 0 | 0 | 2 | 0 |
| [`RHF-004`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/package.json#L145-L147) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 114 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 6 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 114 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 6 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 114 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 2 | 0 | 4 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 28 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 114 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 6 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 2 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 62 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 18 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 41 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 3 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 41 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 23 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 23 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 41 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 18 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TRPC-005`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L135-L163) | 0 | 1 | 0 | 0 |
| [`TRPC-007`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/initTRPC.ts#L173-L186) | 0 | 1 | 0 | 0 |
| [`TRPC-009`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/transformer.ts#L80-L87) | 0 | 0 | 1 | 0 |
| [`TRPC-010`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/rpc/codes.ts#L11-L44) | 0 | 6 | 1 | 0 |
| [`TRPC-011`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 6 | 1 | 0 |
| [`TRPC-012`](https://github.com/trpc/trpc/blob/cc244082da130563811707d8d3bd0bbfef1c99dd/packages/server/src/unstable-core-do-not-import/error/TRPCError.ts#L95-L122) | 0 | 6 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 18 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 31 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 4 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 62 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 11 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 7 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 26 | 6 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 91 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudinary/url-gen`, `@eslint/js`, `@headlessui/react`, `@ianvs/prettier-plugin-sort-imports`, `@marsidev/react-turnstile`, `@mdx-js/mdx`, `@mdx-js/react`, `@next/bundle-analyzer`, `@next/eslint-plugin-next`, `@number-flow/react`, `@opentelemetry/api`, `@opentelemetry/exporter-logs-otlp-http`, `@opentelemetry/resources`, `@opentelemetry/sdk-logs`, `@playwright/test`, `@posthog/nextjs-config`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-slot`, `@radix-ui/react-tooltip`, `@react-email/render`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@testing-library/jest-dom`, `@trpc/client`, `@trpc/next`, `@trpc/react-query`, `@types/eslint-plugin-jsx-a11y`, `@types/mdast`, `@types/mdx`, `@types/node`, `@types/pluralize`, `@types/react`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@upstash/ratelimit`, `@upstash/redis`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `cmdk`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-unused-imports`, `fathom-client`, `feed`, `github-slugger`, `gray-matter`, `jiti`, `jsdom`, `knip`, `lucide-react`, `micro`, `next-cloudinary`, `next-mdx-remote`, `nuqs`, `pagefind`, `pluralize`, `postcss`, `posthog-js`, `posthog-node`, `prettier`, `prettier-plugin-tailwindcss`, `prism-react-renderer`, `react-aria`, `react-email`, `react-stately`, `rehype-img-size`, `rehype-slug`, `remark-gfm`, `remark-mdx`, `remark-parse`, `remark-stringify`, `sass`, `schema-dts`, `sharp`, `slugify`, `sonner`, `superjson`, `svix`, `tailwind-merge`, `tailwindcss-animate`, `tsx`, `typescript`, `typescript-eslint`, `unified`, `vite-tsconfig-paths`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/mbifulco/blog.git
cd blog
git checkout b16b32a543518aac74ed77c0228e4ee933432dff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
