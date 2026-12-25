# 4ssh1/fitness-chatbot

The scan reported no problems. 20 of the 281 checks stayed open.

| | |
|---|---|
| Project | [4ssh1/fitness-chatbot](https://github.com/4ssh1/fitness-chatbot) |
| Commit | [`77ec93a`](https://github.com/4ssh1/fitness-chatbot/tree/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 48 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 281 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 92 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 169 | The rule does not concern this place or the installed version |
| **Total** | **281** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [4ssh1__fitness-chatbot.csv](4ssh1__fitness-chatbot.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 11 | Another function builds it. |
| The call cannot be followed | 7 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [src/app/api/ai/route.ts:23](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/ai/route.ts#L23) | Unresolved result flow for POST |
| 2 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry GET |
| 3 | `NEXT-HANDLER-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry POST |
| 4 | `NEXT-HANDLER-001` | [src/app/api/chat/route.ts:6](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/chat/route.ts#L6) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [src/app/api/chat/route.ts:49](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/chat/route.ts#L49) | Unresolved result flow for POST |
| 6 | `NEXT-HANDLER-001` | [src/app/api/chat/route.ts:96](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/chat/route.ts#L96) | Unresolved result flow for PATCH |
| 7 | `NEXT-HANDLER-001` | [src/app/api/chat/route.ts:121](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/chat/route.ts#L121) | Unresolved result flow for DELETE |
| 8 | `NEXT-HANDLER-001` | [src/app/api/chat/title/route.ts:14](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/chat/title/route.ts#L14) | Unresolved result flow for POST |
| 9 | `NEXT-HANDLER-001` | [src/app/api/ingest/route.ts:4](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/ingest/route.ts#L4) | Unresolved result flow for POST |
| 10 | `NEXT-ISR-001` | [src/app/api/ai/route.ts:23](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/ai/route.ts#L23) | Unresolved invocation target |
| 11 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry GET |
| 12 | `NEXT-ISR-001` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Unresolved entry POST |
| 13 | `NEXT-ISR-001` | [src/app/api/chat/route.ts:6](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/chat/route.ts#L6) | Unsupported invocation path |
| 14 | `NEXT-ISR-001` | [src/app/api/chat/route.ts:49](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/chat/route.ts#L49) | Unsupported invocation path |
| 15 | `NEXT-ISR-001` | [src/app/api/chat/route.ts:96](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/chat/route.ts#L96) | Unsupported invocation path |
| 16 | `NEXT-ISR-001` | [src/app/api/chat/route.ts:121](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/chat/route.ts#L121) | Unsupported invocation path |
| 17 | `NEXT-ISR-001` | [src/app/api/chat/title/route.ts:14](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/chat/title/route.ts#L14) | Unsupported invocation path |
| 18 | `NEXT-ISR-001` | [src/app/api/ingest/route.ts:4](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/ingest/route.ts#L4) | Unsupported invocation path |
| 19 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:4](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/src/app/api/auth/%5B...nextauth%5D/route.ts#L4) | Cannot verify next-auth#default providers |
| 20 | `NEXTAUTH-003` | [proxy.ts:40](https://github.com/4ssh1/fitness-chatbot/blob/77ec93afbf4e9d411f4897ac9f3f7af65ae0a447/proxy.ts#L40) | Cannot verify next-auth/jwt#getToken req |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.0 | 0 | 44 | 18 | 169 |
| `react` | 19.2.0 | 0 | 32 | 0 | 0 |
| `next-auth` | 4.24.13 | 0 | 7 | 2 | 0 |
| `zod` | 4.3.6 | 0 | 9 | 0 | 0 |
| `react-dom` | 19.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.17 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **92** | **20** | **169** |

<details>
<summary>Results by rule (36 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 63 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 8 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 63 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 8 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 9 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 9 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOADING-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/app-render/create-component-tree.tsx#L444) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 5 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 18 | 0 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 9 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 10 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-003`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-004`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/jwt/index.ts#L64-L120) | 0 | 1 | 0 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 20 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 1 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 31 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@langchain/core`, `@langchain/google-genai`, `@langchain/mongodb`, `@langchain/textsplitters`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/mongo-sanitize`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@upstash/ratelimit`, `@upstash/redis`, `@vercel/postgres`, `babel-plugin-react-compiler`, `baseline-browser-mapping`, `dotenv`, `eslint`, `eslint-config-next`, `framer-motion`, `idb`, `langchain`, `mongo-sanitize`, `mongodb`, `pdf-parse`, `react-hot-toast`, `react-icons`, `react-markdown`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/4ssh1/fitness-chatbot.git
cd fitness-chatbot
git checkout 77ec93afbf4e9d411f4897ac9f3f7af65ae0a447
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
