# ThousandBirdsInc/chidori

The scan reported no problems. 40 of the 365 checks stayed open.

| | |
|---|---|
| Project | [ThousandBirdsInc/chidori](https://github.com/ThousandBirdsInc/chidori) |
| Commit | [`d42faf7`](https://github.com/ThousandBirdsInc/chidori/tree/d42faf79b82f4b3285de30a2e53666310a25639f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 276 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 365 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 77 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 248 | The rule does not concern this place or the installed version |
| **Total** | **365** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ThousandBirdsInc__chidori.csv](ThousandBirdsInc__chidori.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| No separate reason recorded | 21 | Usually a project-wide gap, listed below, keeps these checks open. |
| The rendered output cannot be read | 8 | It comes from other components or from a condition. |
| A configuration value cannot be read | 6 | For example, a function builds the configuration. |
| The code may not run | 2 | It depends on a condition that the source does not settle. |
| An export or result cannot be read | 2 | Another function builds it. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **40** | |

The scan also recorded these project-wide gaps:

- No verified release binding for valibot (missing lock evidence for valibot)
- No verified release binding for react (missing lock evidence for react)
- Cannot resolve configuration ([website/next.config.mjs:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/next.config.mjs#L1))

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-ACTION-001` | [website/app/(home)/playground/schema-form.tsx:15](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/playground/schema-form.tsx#L15) | Conditional module reachability |
| 2 | `NEXT-ACTION-001` | [website/app/(home)/playground/source-editor.tsx:31](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/playground/source-editor.tsx#L31) | Conditional module reachability |
| 3 | `NEXT-APP-001` | [website/app/(home)/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/page.tsx#L1) | - |
| 4 | `NEXT-APP-001` | [website/app/(home)/playground/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/playground/page.tsx#L1) | - |
| 5 | `NEXT-APP-001` | [website/app/api/search/route.ts:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/api/search/route.ts#L1) | - |
| 6 | `NEXT-APP-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 7 | `NEXT-CONFIG-001` | [website/next.config.mjs:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/next.config.mjs#L1) | Unresolved configuration field pageExtensions |
| 8 | `NEXT-CONFIG-002` | [website/next.config.mjs:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/next.config.mjs#L1) | Unresolved configuration field distDir |
| 9 | `NEXT-CONFIG-003` | [website/next.config.mjs:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/next.config.mjs#L1) | Unresolved configuration field basePath |
| 10 | `NEXT-FETCH-001` | [website/app/(home)/layout.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/layout.tsx#L1) | Unresolved nested view calls |
| 11 | `NEXT-FETCH-001` | [website/app/(home)/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 12 | `NEXT-FETCH-001` | [website/app/(home)/playground/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/playground/page.tsx#L1) | - |
| 13 | `NEXT-FETCH-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-FETCH-001` | [website/app/docs/layout.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-FETCH-001` | [website/app/layout.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/layout.tsx#L1) | - |
| 16 | `NEXT-GROUP-001` | [website/app/(home)/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/page.tsx#L1) | - |
| 17 | `NEXT-GROUP-001` | [website/app/(home)/playground/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/playground/page.tsx#L1) | - |
| 18 | `NEXT-HANDLER-001` | [website/app/api/search/route.ts:8](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/api/search/route.ts#L8) | Unresolved entry GET |
| 19 | `NEXT-LAYOUT-001` | [website/app/layout.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/layout.tsx#L1) | - |
| 20 | `NEXT-LINK-001` | [website/app/(home)/page.tsx:78](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/page.tsx#L78) | Cannot verify next/link#default href, as |
| 21 | `NEXT-LOCALE-001` | [website/next.config.mjs:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/next.config.mjs#L1) | Unresolved configuration combination |
| 22 | `NEXT-META-001` | [website/app/(home)/layout.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/layout.tsx#L1) | - |
| 23 | `NEXT-META-001` | [website/app/(home)/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/page.tsx#L1) | - |
| 24 | `NEXT-META-001` | [website/app/(home)/playground/page.tsx:4](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/playground/page.tsx#L4) | - |
| 25 | `NEXT-META-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | - |
| 26 | `NEXT-META-001` | [website/app/docs/layout.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/docs/layout.tsx#L1) | - |
| 27 | `NEXT-META-001` | [website/app/layout.tsx:8](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/layout.tsx#L8) | - |
| 28 | `NEXT-RENDER-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:37](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L37) | Unresolved return for generateStaticParams |
| 29 | `NEXT-RSC-001` | [website/app/(home)/layout.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/layout.tsx#L1) | Unresolved nested view calls |
| 30 | `NEXT-RSC-001` | [website/app/(home)/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/page.tsx#L1) | Unresolved nested view calls |
| 31 | `NEXT-RSC-001` | [website/app/(home)/playground/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/%28home%29/playground/page.tsx#L1) | - |
| 32 | `NEXT-RSC-001` | [website/app/api/search/route.ts:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/api/search/route.ts#L1) | - |
| 33 | `NEXT-RSC-001` | [website/app/docs/\[\[...slug\]\]/page.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/docs/%5B%5B...slug%5D%5D/page.tsx#L1) | Unresolved nested view calls |
| 34 | `NEXT-RSC-001` | [website/app/docs/layout.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/docs/layout.tsx#L1) | Unresolved nested view calls |
| 35 | `NEXT-RSC-001` | [website/app/layout.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/app/layout.tsx#L1) | - |
| 36 | `NEXT-RSC-001` | [website/lib/layout.shared.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/lib/layout.shared.tsx#L1) | - |
| 37 | `NEXT-RSC-001` | [website/lib/source.ts:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/lib/source.ts#L1) | - |
| 38 | `NEXT-RSC-001` | [website/mdx-components.tsx:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/mdx-components.tsx#L1) | - |
| 39 | `NEXT-TARGET-001` | [website/next.config.mjs:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/next.config.mjs#L1) | Unresolved configuration field target |
| 40 | `NEXT-WORKSPACE-001` | [website/next.config.mjs:1](https://github.com/ThousandBirdsInc/chidori/blob/d42faf79b82f4b3285de30a2e53666310a25639f/website/next.config.mjs#L1) | Unresolved configuration field transpilePackages |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.20 | 0 | 2 | 40 | 248 |
| `react` | 19.2.7 | 0 | 75 | 0 | 0 |
| `react-dom` | 19.2.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **77** | **40** | **248** |

<details>
<summary>Results by rule (29 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 2 | 109 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 4 | 0 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 111 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 12 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 1 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 1 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 6 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 2 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 1 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 1 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 6 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 1 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 10 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 1 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 7 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 5 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 1 | 0 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 13 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 56 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, `valibot`, so their rules did not run.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/lang-javascript`, `@rjsf/core`, `@rjsf/utils`, `@rjsf/validator-ajv8`, `@tailwindcss/postcss`, `@types/mdx`, `@types/node`, `@types/react`, `@types/react-dom`, `@uiw/react-codemirror`, `ajv`, `fast-toml`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui`, `geist`, `postcss`, `typescript`, `unist-util-visit`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ThousandBirdsInc/chidori.git
cd chidori
git checkout d42faf79b82f4b3285de30a2e53666310a25639f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
