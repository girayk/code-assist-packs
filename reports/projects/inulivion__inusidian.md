# inulivion/inusidian

The scan reported no problems. 13 of the 444 checks stayed open.

| | |
|---|---|
| Project | [inulivion/inusidian](https://github.com/inulivion/inusidian) |
| Commit | [`a517126`](https://github.com/inulivion/inusidian/tree/a517126d81805ee11d701eeefae656c7ba6bb4d2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 100 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 444 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 145 | The code follows the rule |
| Open | 13 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 286 | The rule does not concern this place or the installed version |
| **Total** | **444** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [inulivion__inusidian.csv](inulivion__inusidian.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 5 | Another function builds it. |
| The call cannot be followed | 5 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| The rendered output cannot be read | 2 | It comes from other components or from a condition. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **13** | |

<details>
<summary>All 13 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [muzzle/src/app/(authorized)/home/page.tsx:1](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/%28authorized%29/home/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-HANDLER-001` | [muzzle/src/app/api/\[...path\]/route.ts:8](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/api/%5B...path%5D/route.ts#L8) | Unresolved result for DELETE |
| 3 | `NEXT-HANDLER-001` | [muzzle/src/app/api/\[...path\]/route.ts:8](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/api/%5B...path%5D/route.ts#L8) | Unresolved result for GET |
| 4 | `NEXT-HANDLER-001` | [muzzle/src/app/api/\[...path\]/route.ts:8](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/api/%5B...path%5D/route.ts#L8) | Unresolved result for PATCH |
| 5 | `NEXT-HANDLER-001` | [muzzle/src/app/api/\[...path\]/route.ts:8](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/api/%5B...path%5D/route.ts#L8) | Unresolved result for POST |
| 6 | `NEXT-HANDLER-001` | [muzzle/src/app/api/\[...path\]/route.ts:8](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/api/%5B...path%5D/route.ts#L8) | Unresolved result for PUT |
| 7 | `NEXT-ISR-001` | [muzzle/src/app/api/\[...path\]/route.ts:12](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/api/%5B...path%5D/route.ts#L12) | Unresolved invocation target |
| 8 | `NEXT-ISR-001` | [muzzle/src/app/api/\[...path\]/route.ts:13](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/api/%5B...path%5D/route.ts#L13) | Unresolved invocation target |
| 9 | `NEXT-ISR-001` | [muzzle/src/app/api/\[...path\]/route.ts:14](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/api/%5B...path%5D/route.ts#L14) | Unresolved invocation target |
| 10 | `NEXT-ISR-001` | [muzzle/src/app/api/\[...path\]/route.ts:15](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/api/%5B...path%5D/route.ts#L15) | Unresolved invocation target |
| 11 | `NEXT-ISR-001` | [muzzle/src/app/api/\[...path\]/route.ts:16](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/api/%5B...path%5D/route.ts#L16) | Unresolved invocation target |
| 12 | `NEXT-LINK-001` | [muzzle/src/components/ui/button.tsx:101](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/components/ui/button.tsx#L101) | Cannot verify next/link#default href, as |
| 13 | `NEXT-RSC-001` | [muzzle/src/app/(authorized)/home/page.tsx:1](https://github.com/inulivion/inusidian/blob/a517126d81805ee11d701eeefae656c7ba6bb4d2/muzzle/src/app/%28authorized%29/home/page.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.6 | 0 | 75 | 13 | 286 |
| `zod` | 4.6.7 | 0 | 37 | 0 | 0 |
| `react` | 19.3.1 | 0 | 18 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 12 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 2 | 0 | 0 |
| `hono` | 5.0.2 | 0 | 1 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **145** | **13** | **286** |

<details>
<summary>Results by rule (39 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 6 | 0 | 0 |
| [`DRIZZLE-004`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/relations.ts#L508-L518) | 0 | 6 | 0 | 0 |
| [`HONO-018`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/middleware/jwk/jwk.ts#L70-L72) | 0 | 1 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 10 | 0 | 110 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 10 | 0 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 120 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 2 | 0 | 20 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 9 | 1 | 1 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 5 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 5 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 11 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 23 | 1 | 1 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 5 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 12 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 10 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 9 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 1 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 16 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 2 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@vitejs/plugin-react`, `react-dom`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth0/nextjs-auth0`, `@cloudflare/vite-plugin`, `@cloudflare/vitest-plugin`, `@hono/zod-validator`, `@radix-ui/react-accordion`, `@radix-ui/react-dialog`, `@radix-ui/react-label`, `@radix-ui/react-slot`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@vinext/cloudflare`, `@vitejs/plugin-rsc`, `cf`, `class-variance-authority`, `clsx`, `drizzle-kit`, `eslint`, `eslint-config-next`, `lucide-react`, `next-themes`, `pnpm`, `postcss`, `prettier`, `prettier-plugin-tailwindcss`, `react-icons`, `react-server-dom-webpack`, `recharts`, `sonner`, `tailwind-merge`, `tw-animate-css`, `typescript`, `vinext`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/inulivion/inusidian.git
cd inusidian
git checkout a517126d81805ee11d701eeefae656c7ba6bb4d2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
