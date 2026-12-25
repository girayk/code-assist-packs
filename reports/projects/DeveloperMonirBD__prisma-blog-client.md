# DeveloperMonirBD/prisma-blog-client

The scan reported no problems. 17 of the 676 checks stayed open.

| | |
|---|---|
| Project | [DeveloperMonirBD/prisma-blog-client](https://github.com/DeveloperMonirBD/prisma-blog-client) |
| Commit | [`9f5f49d`](https://github.com/DeveloperMonirBD/prisma-blog-client/tree/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 93 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 676 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 187 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 472 | The rule does not concern this place or the installed version |
| **Total** | **676** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DeveloperMonirBD__prisma-blog-client.csv](DeveloperMonirBD__prisma-blog-client.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| An export or result cannot be read | 1 | Another function builds it. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/(commonLayout)/blogs/\[id\]/page.tsx:1](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/app/%28commonLayout%29/blogs/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-IMAGE-001` | [src/components/layout/Navbar.tsx:87](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L87) | Cannot verify next/image#default width, height |
| 3 | `NEXT-IMAGE-001` | [src/components/layout/Navbar.tsx:129](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L129) | Cannot verify next/image#default width, height |
| 4 | `NEXT-IMAGE-001` | [src/components/layout/Navbar.tsx:145](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L145) | Cannot verify next/image#default width, height |
| 5 | `NEXT-LINK-001` | [src/components/layout/Navbar.tsx:86](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L86) | Cannot verify next/link#default href, as |
| 6 | `NEXT-LINK-001` | [src/components/layout/Navbar.tsx:111](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L111) | Cannot verify next/link#default href, as |
| 7 | `NEXT-LINK-001` | [src/components/layout/Navbar.tsx:117](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L117) | Cannot verify next/link#default href, as |
| 8 | `NEXT-LINK-001` | [src/components/layout/Navbar.tsx:128](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L128) | Cannot verify next/link#default href, as |
| 9 | `NEXT-LINK-001` | [src/components/layout/Navbar.tsx:144](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L144) | Cannot verify next/link#default href, as |
| 10 | `NEXT-LINK-001` | [src/components/layout/Navbar.tsx:163](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L163) | Cannot verify next/link#default href, as |
| 11 | `NEXT-LINK-001` | [src/components/layout/Navbar.tsx:168](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L168) | Cannot verify next/link#default href, as |
| 12 | `NEXT-LINK-001` | [src/components/layout/Navbar.tsx:187](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L187) | Cannot verify next/link#default href, as |
| 13 | `NEXT-LINK-001` | [src/components/layout/Navbar.tsx:197](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/Navbar.tsx#L197) | Cannot verify next/link#default href, as |
| 14 | `NEXT-LINK-001` | [src/components/layout/app-sidebar.tsx:52](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/layout/app-sidebar.tsx#L52) | Cannot verify next/link#default href, as |
| 15 | `NEXT-RENDER-001` | [src/app/(commonLayout)/blogs/\[id\]/page.tsx:15](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/app/%28commonLayout%29/blogs/%5Bid%5D/page.tsx#L15) | Unresolved return for generateStaticParams |
| 16 | `NEXT-REVALIDATE-001` | [src/components/modules/user/createBlog/CreateBlogFormServer.tsx:63](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/components/modules/user/createBlog/CreateBlogFormServer.tsx#L63) | A condition decides whether next/cache#revalidateTag runs |
| 17 | `NEXT-RSC-001` | [src/app/(commonLayout)/blogs/\[id\]/page.tsx:1](https://github.com/DeveloperMonirBD/prisma-blog-client/blob/9f5f49d072292c4c54f1bc05e3a18ecb1a638a09/src/app/%28commonLayout%29/blogs/%5Bid%5D/page.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.5 | 0 | 150 | 17 | 472 |
| `react` | 19.2.8 | 0 | 17 | 0 | 0 |
| `zod` | 4.6.5 | 0 | 14 | 0 | 0 |
| `@tanstack/react-form` | 1.33.5 | 0 | 6 | 0 | 0 |
| `@tanstack/react-query` | 5.104.3 | 0 | 0 | 0 | 0 |
| `better-auth` | 1.7.6 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **187** | **17** | **472** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 2 | 0 | 181 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 20 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 183 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 48 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 23 | 1 | 2 |
| [`NEXT-FILE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/error.mdx#L21) | 0 | 0 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 12 | 0 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 3 | 7 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 10 | 10 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 26 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-REVALIDATE-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/web/spec-extension/revalidate.ts#L41-L45) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 37 | 1 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 26 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 11 | 0 | 14 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`TQ-FORM-001`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/react-form/src/useForm.tsx#L174-L221) | 0 | 3 | 0 | 0 |
| [`TQ-FORM-009`](https://github.com/TanStack/form/blob/9e4588b8109c52bb37f378367f10434116d5a27d/packages/form-core/src/FormApi.ts#L436-L583) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 11 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@tanstack/react-query`, `better-auth`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@base-ui/react`, `@t3-oss/env-nextjs`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `class-variance-authority`, `cn`, `eslint`, `eslint-config-next`, `lucide-react`, `next-themes`, `shadcn`, `sonner`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DeveloperMonirBD/prisma-blog-client.git
cd prisma-blog-client
git checkout 9f5f49d072292c4c54f1bc05e3a18ecb1a638a09
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
