# Sarthak816/NextFlow

The scan reported 2 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [Sarthak816/NextFlow](https://github.com/Sarthak816/NextFlow) |
| Commit | [`1434b1f`](https://github.com/Sarthak816/NextFlow/tree/1434b1f52c05b2793fcb3cc1a90feea5efec5342) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 32 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 199 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 58 | The code follows the rule |
| Open | 10 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 129 | The rule does not concern this place or the installed version |
| **Total** | **199** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sarthak816__NextFlow.csv](Sarthak816__NextFlow.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `CLERK-NEXT-005`, 2 places

| | |
|---|---|
| Rule | `CLERK-NEXT-005` ([source](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42)) |
| Severity | Warning |
| Library | `@clerk/nextjs` 7.0.8 |
| Review | Not reviewed |

**Problem.** createRouteMatcher() is deprecated since 7.5.14: it emits a deprecation warning and middleware-based path matching can diverge from how Next.js routes requests.

**Fix.** Move the auth check into each page, layout, Route Handler or Server Action that accesses protected data.

**Locations.** Withheld, because this kind of warning can point to a security weakness. It does not prove one.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 5 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **10** | |

<details>
<summary>All 10 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [src/app/api/execute/route.ts:102](https://github.com/Sarthak816/NextFlow/blob/1434b1f52c05b2793fcb3cc1a90feea5efec5342/src/app/api/execute/route.ts#L102) | Unresolved result flow for POST |
| 2 | `NEXT-HANDLER-001` | [src/app/api/workflows/route.ts:12](https://github.com/Sarthak816/NextFlow/blob/1434b1f52c05b2793fcb3cc1a90feea5efec5342/src/app/api/workflows/route.ts#L12) | Unresolved result flow for POST |
| 3 | `NEXT-HANDLER-001` | [src/app/api/workflows/route.ts:42](https://github.com/Sarthak816/NextFlow/blob/1434b1f52c05b2793fcb3cc1a90feea5efec5342/src/app/api/workflows/route.ts#L42) | Unresolved result flow for GET |
| 4 | `NEXT-HANDLER-001` | [src/app/api/workflows/runs/\[runId\]/route.ts:5](https://github.com/Sarthak816/NextFlow/blob/1434b1f52c05b2793fcb3cc1a90feea5efec5342/src/app/api/workflows/runs/%5BrunId%5D/route.ts#L5) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [src/app/api/workflows/runs/route.ts:5](https://github.com/Sarthak816/NextFlow/blob/1434b1f52c05b2793fcb3cc1a90feea5efec5342/src/app/api/workflows/runs/route.ts#L5) | Unresolved result flow for GET |
| 6 | `NEXT-ISR-001` | [src/app/api/execute/route.ts:102](https://github.com/Sarthak816/NextFlow/blob/1434b1f52c05b2793fcb3cc1a90feea5efec5342/src/app/api/execute/route.ts#L102) | Unsupported invocation path |
| 7 | `NEXT-ISR-001` | [src/app/api/workflows/route.ts:12](https://github.com/Sarthak816/NextFlow/blob/1434b1f52c05b2793fcb3cc1a90feea5efec5342/src/app/api/workflows/route.ts#L12) | Unsupported invocation path |
| 8 | `NEXT-ISR-001` | [src/app/api/workflows/route.ts:42](https://github.com/Sarthak816/NextFlow/blob/1434b1f52c05b2793fcb3cc1a90feea5efec5342/src/app/api/workflows/route.ts#L42) | Unsupported invocation path |
| 9 | `NEXT-ISR-001` | [src/app/api/workflows/runs/\[runId\]/route.ts:5](https://github.com/Sarthak816/NextFlow/blob/1434b1f52c05b2793fcb3cc1a90feea5efec5342/src/app/api/workflows/runs/%5BrunId%5D/route.ts#L5) | Unsupported invocation path |
| 10 | `NEXT-ISR-001` | [src/app/api/workflows/runs/route.ts:5](https://github.com/Sarthak816/NextFlow/blob/1434b1f52c05b2793fcb3cc1a90feea5efec5342/src/app/api/workflows/runs/route.ts#L5) | Unresolved invocation target |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.2 | 0 | 29 | 10 | 122 |
| `react` | 19.2.4 | 0 | 13 | 0 | 0 |
| `@clerk/nextjs` | 7.0.8 | 2 | 6 | 0 | 0 |
| `zod` | 4.3.6 | 0 | 8 | 0 | 0 |
| `@prisma/client` | 5.22.0 | 0 | 0 | 0 | 7 |
| `zustand` | 5.0.12 | 0 | 2 | 0 | 0 |
| `date-fns` | 4.1.0 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **58** | **10** | **129** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CLERK-NEXT-005`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/server/routeMatcher.ts#L26-L42) | 2 | 0 | 0 | 0 |
| [`CLERK-NEXT-006`](https://github.com/clerk/javascript/blob/985ed9be05fb3d105bce9fd33563139ee0a60328/packages/nextjs/src/app-router/server/auth.ts#L74-L81) | 0 | 6 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 45 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 7 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 45 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 4 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 10 | 0 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 8 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 3 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 0 | 1 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 0 | 1 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 0 | 1 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 0 | 1 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 0 | 1 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 0 | 1 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 4 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 3 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@prisma/client` 5.22.0 (rules cover 7.x).
- **No matching code.** The rules for `date-fns`, `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@google/generative-ai`, `@tailwindcss/postcss`, `@trigger.dev/react-hooks`, `@trigger.dev/sdk`, `@types/node`, `@types/react`, `@types/react-dom`, `@uppy/core`, `@uppy/dashboard`, `@uppy/file-input`, `@uppy/react`, `@uppy/transloadit`, `@uppy/xhr-upload`, `@xyflow/react`, `class-variance-authority`, `clsx`, `dotenv`, `eslint`, `eslint-config-next`, `framer-motion`, `immer`, `lucide-react`, `prisma`, `sharp`, `tailwind-merge`, `typescript`, `uppy`, `uuid`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sarthak816/NextFlow.git
cd NextFlow
git checkout 1434b1f52c05b2793fcb3cc1a90feea5efec5342
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
