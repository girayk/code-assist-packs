# chorus-codes/chorus

The scan reported no problems. 17 of the 2,005 checks stayed open.

| | |
|---|---|
| Project | [chorus-codes/chorus](https://github.com/chorus-codes/chorus), "Driver-agnostic multi-LLM peer review for code decisions. Bring your own CLI; Chorus convenes 2-4 other LLMs to review the work before you ship." |
| Commit | [`5e0eabb`](https://github.com/chorus-codes/chorus/tree/5e0eabbf60b0a45c6b00432f696d38d18dc68f88) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 334 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,005 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 162 | The code follows the rule |
| Open | 17 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,826 | The rule does not concern this place or the installed version |
| **Total** | **2,005** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [chorus-codes__chorus.csv](chorus-codes__chorus.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 6 | Another function builds it. |
| The call cannot be followed | 6 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 4 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **17** | |

<details>
<summary>All 17 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/connect/page.tsx:1](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/connect/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-HANDLER-001` | [src/app/api/daemon/\[...path\]/route.ts:47](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/daemon/%5B...path%5D/route.ts#L47) | Unresolved result flow for DELETE |
| 4 | `NEXT-HANDLER-001` | [src/app/api/daemon/\[...path\]/route.ts:47](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/daemon/%5B...path%5D/route.ts#L47) | Unresolved result flow for GET |
| 5 | `NEXT-HANDLER-001` | [src/app/api/daemon/\[...path\]/route.ts:47](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/daemon/%5B...path%5D/route.ts#L47) | Unresolved result flow for PATCH |
| 6 | `NEXT-HANDLER-001` | [src/app/api/daemon/\[...path\]/route.ts:47](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/daemon/%5B...path%5D/route.ts#L47) | Unresolved result flow for POST |
| 7 | `NEXT-HANDLER-001` | [src/app/api/daemon/\[...path\]/route.ts:47](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/daemon/%5B...path%5D/route.ts#L47) | Unresolved result flow for PUT |
| 8 | `NEXT-HANDLER-001` | [src/app/api/run-artifacts/\[chatId\]/route.ts:331](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/run-artifacts/%5BchatId%5D/route.ts#L331) | Unresolved result flow for GET |
| 9 | `NEXT-ISR-001` | [src/app/api/daemon/\[...path\]/route.ts:153](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/daemon/%5B...path%5D/route.ts#L153) | Unresolved invocation target |
| 10 | `NEXT-ISR-001` | [src/app/api/daemon/\[...path\]/route.ts:154](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/daemon/%5B...path%5D/route.ts#L154) | Unresolved invocation target |
| 11 | `NEXT-ISR-001` | [src/app/api/daemon/\[...path\]/route.ts:155](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/daemon/%5B...path%5D/route.ts#L155) | Unresolved invocation target |
| 12 | `NEXT-ISR-001` | [src/app/api/daemon/\[...path\]/route.ts:156](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/daemon/%5B...path%5D/route.ts#L156) | Unresolved invocation target |
| 13 | `NEXT-ISR-001` | [src/app/api/daemon/\[...path\]/route.ts:157](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/daemon/%5B...path%5D/route.ts#L157) | Unresolved invocation target |
| 14 | `NEXT-ISR-001` | [src/app/api/run-artifacts/\[chatId\]/route.ts:331](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/api/run-artifacts/%5BchatId%5D/route.ts#L331) | Unresolved invocation target |
| 15 | `NEXT-LINK-001` | [src/components/app-sidebar.tsx:293](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/components/app-sidebar.tsx#L293) | Cannot verify next/link#default href, as |
| 16 | `NEXT-RSC-001` | [src/app/connect/page.tsx:1](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/connect/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/chorus-codes/chorus/blob/5e0eabbf60b0a45c6b00432f696d38d18dc68f88/src/app/page.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.2.4 | 0 | 85 | 17 | 1,463 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 250 |
| `vitest` | 2.1.9 | 0 | 0 | 0 | 113 |
| `react` | 19.2.4 | 0 | 76 | 0 | 0 |
| `fastify` | 5.8.5 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **162** | **17** | **1,826** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 702 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 12 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 702 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 10 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 4 | 2 | 5 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 9 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 6 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 6 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 14 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 11 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 23 | 2 | 5 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 6 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 13 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 23 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 12 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 39 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 76 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 33 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 1 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 0 | 0 | 1 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 0 | 0 | 1 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 1 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 0 | 0 | 1 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 44 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 22 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 16 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 163 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 2.1.9 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x).
- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cors`, `@libsql/client`, `@modelcontextprotocol/sdk`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `chokidar`, `class-variance-authority`, `clsx`, `commander`, `eslint`, `eslint-config-next`, `lucide-react`, `open`, `radix-ui`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`, `typescript-eslint`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/chorus-codes/chorus.git
cd chorus
git checkout 5e0eabbf60b0a45c6b00432f696d38d18dc68f88
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
