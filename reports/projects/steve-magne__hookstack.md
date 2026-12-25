# steve-magne/hookstack

The scan reported no problems. 18 of the 1,622 checks stayed open.

| | |
|---|---|
| Project | [steve-magne/hookstack](https://github.com/steve-magne/hookstack), "Catalogue de hooks agentiques pour Claude Code" |
| Commit | [`cfa2405`](https://github.com/steve-magne/hookstack/tree/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 364 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,622 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 88 | The code follows the rule |
| Open | 18 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1,516 | The rule does not concern this place or the installed version |
| **Total** | **1,622** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [steve-magne__hookstack.csv](steve-magne__hookstack.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| The rendered output cannot be read | 12 | It comes from other components or from a condition. |
| An export or result cannot be read | 4 | Another function builds it. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **18** | |

<details>
<summary>All 18 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-FETCH-001` | [src/app/about/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/about/page.tsx#L1) | Unresolved nested view calls |
| 2 | `NEXT-FETCH-001` | [src/app/evolution/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/evolution/page.tsx#L1) | Unresolved nested view calls |
| 3 | `NEXT-FETCH-001` | [src/app/guides/\[slug\]/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/guides/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 4 | `NEXT-FETCH-001` | [src/app/guides/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/guides/page.tsx#L1) | Unresolved nested view calls |
| 5 | `NEXT-FETCH-001` | [src/app/hook/\[slug\]/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/hook/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 6 | `NEXT-FETCH-001` | [src/app/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/page.tsx#L1) | Unresolved nested view calls |
| 7 | `NEXT-HANDLER-001` | [src/app/api/hooks/route.ts:4](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/api/hooks/route.ts#L4) | Unresolved result flow for GET |
| 8 | `NEXT-HANDLER-001` | [src/app/llms.txt/route.ts:18](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/llms.txt/route.ts#L18) | Unresolved result flow for GET |
| 9 | `NEXT-ISR-001` | [src/app/api/hooks/route.ts:4](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/api/hooks/route.ts#L4) | Unresolved invocation target |
| 10 | `NEXT-ISR-001` | [src/app/llms.txt/route.ts:18](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/llms.txt/route.ts#L18) | Unresolved invocation target |
| 11 | `NEXT-RENDER-001` | [src/app/guides/\[slug\]/page.tsx:9](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/guides/%5Bslug%5D/page.tsx#L9) | Unresolved return for generateStaticParams |
| 12 | `NEXT-RENDER-001` | [src/app/hook/\[slug\]/page.tsx:14](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/hook/%5Bslug%5D/page.tsx#L14) | Unresolved return for generateStaticParams |
| 13 | `NEXT-RSC-001` | [src/app/about/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/about/page.tsx#L1) | Unresolved nested view calls |
| 14 | `NEXT-RSC-001` | [src/app/evolution/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/evolution/page.tsx#L1) | Unresolved nested view calls |
| 15 | `NEXT-RSC-001` | [src/app/guides/\[slug\]/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/guides/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 16 | `NEXT-RSC-001` | [src/app/guides/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/guides/page.tsx#L1) | Unresolved nested view calls |
| 17 | `NEXT-RSC-001` | [src/app/hook/\[slug\]/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/hook/%5Bslug%5D/page.tsx#L1) | Unresolved nested view calls |
| 18 | `NEXT-RSC-001` | [src/app/page.tsx:1](https://github.com/steve-magne/hookstack/blob/cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da/src/app/page.tsx#L1) | Unresolved nested view calls |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.3.8 | 0 | 73 | 18 | 1,454 |
| `react` | 18.3.1 | 0 | 0 | 0 | 59 |
| `vitest` | 5.0.0 | 0 | 15 | 0 | 0 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 3 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **88** | **18** | **1,516** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 707 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 8 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 707 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 14 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 6 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 4 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 2 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 1 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 2 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 31 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 7 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L55-L68) | 0 | 1 | 0 | 0 |
| [`NEXT-PROXY-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/proxy.mdx#L253-L260) | 0 | 1 | 0 | 0 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 0 | 2 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 18 | 6 | 0 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 9 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 6 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 12 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 14 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 33 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 5 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 9 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@clack/prompts`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@vitest/coverage-v8`, `ajv`, `ajv-formats`, `jscpd`, `lucide-react`, `motion`, `picocolors`, `three`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/steve-magne/hookstack.git
cd hookstack
git checkout cfa24052575cb6bce9c5dd3c12f5f1c3a9a921da
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
