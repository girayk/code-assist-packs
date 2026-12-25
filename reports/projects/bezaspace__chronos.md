# bezaspace/chronos

The scan reported no problems. 41 of the 142 checks stayed open.

| | |
|---|---|
| Project | [bezaspace/chronos](https://github.com/bezaspace/chronos) |
| Commit | [`6ef5e9a`](https://github.com/bezaspace/chronos/tree/6ef5e9ab4000a1519ea3a71e592a46273d96665a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 11 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 142 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 48 | The code follows the rule |
| Open | 41 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 53 | The rule does not concern this place or the installed version |
| **Total** | **142** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bezaspace__chronos.csv](bezaspace__chronos.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 20 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 18 | It is added in a way that the source does not show completely. |
| An export or result cannot be read | 3 | Another function builds it. |
| **Total** | **41** | |

<details>
<summary>All 41 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [app/page.tsx:277](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L277) | A condition decides whether date-fns#format runs |
| 2 | `DATEFNS-008` | [app/page.tsx:414](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L414) | A condition decides whether date-fns#format runs |
| 3 | `DATEFNS-008` | [app/page.tsx:559](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L559) | Unresolved argument of date-fns#format |
| 4 | `DATEFNS-008` | [app/page.tsx:647](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L647) | Unresolved argument of date-fns#format |
| 5 | `DATEFNS-008` | [app/page.tsx:687](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L687) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [app/page.tsx:701](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L701) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-008` | [app/page.tsx:701](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L701) | Unresolved argument of date-fns#format |
| 8 | `DATEFNS-008` | [app/timeline/page.tsx:257](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L257) | Unresolved argument of date-fns#format |
| 9 | `DATEFNS-008` | [app/timeline/page.tsx:257](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L257) | Unresolved argument of date-fns#format |
| 10 | `DATEFNS-008` | [app/timeline/page.tsx:285](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L285) | A condition decides whether date-fns#format runs |
| 11 | `DATEFNS-008` | [app/timeline/page.tsx:288](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L288) | Unresolved argument of date-fns#format |
| 12 | `DATEFNS-008` | [app/timeline/page.tsx:409](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L409) | A condition decides whether date-fns#format runs |
| 13 | `DATEFNS-008` | [app/timeline/page.tsx:409](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L409) | A condition decides whether date-fns#format runs |
| 14 | `DATEFNS-008` | [app/timeline/page.tsx:466](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L466) | A condition decides whether date-fns#format runs |
| 15 | `DATEFNS-008` | [app/timeline/page.tsx:466](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L466) | A condition decides whether date-fns#format runs |
| 16 | `DATEFNS-009` | [app/page.tsx:187](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L187) | Unresolved argument of date-fns#parseISO |
| 17 | `DATEFNS-009` | [app/page.tsx:187](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L187) | Unresolved argument of date-fns#parseISO |
| 18 | `DATEFNS-009` | [app/page.tsx:194](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L194) | A condition decides whether date-fns#parseISO runs |
| 19 | `DATEFNS-009` | [app/page.tsx:194](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L194) | A condition decides whether date-fns#parseISO runs |
| 20 | `DATEFNS-009` | [app/page.tsx:202](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L202) | A condition decides whether date-fns#parseISO runs |
| 21 | `DATEFNS-009` | [app/page.tsx:277](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L277) | A condition decides whether date-fns#parseISO runs |
| 22 | `DATEFNS-009` | [app/page.tsx:414](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L414) | A condition decides whether date-fns#parseISO runs |
| 23 | `DATEFNS-009` | [app/page.tsx:687](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L687) | A condition decides whether date-fns#parseISO runs |
| 24 | `DATEFNS-009` | [app/page.tsx:701](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L701) | Unresolved argument of date-fns#parseISO |
| 25 | `DATEFNS-009` | [app/page.tsx:701](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/page.tsx#L701) | Unresolved argument of date-fns#parseISO |
| 26 | `DATEFNS-009` | [app/timeline/page.tsx:152](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L152) | Unresolved argument of date-fns#parseISO |
| 27 | `DATEFNS-009` | [app/timeline/page.tsx:153](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L153) | Unresolved argument of date-fns#parseISO |
| 28 | `DATEFNS-009` | [app/timeline/page.tsx:153](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L153) | Unresolved argument of date-fns#parseISO |
| 29 | `DATEFNS-009` | [app/timeline/page.tsx:163](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L163) | Unresolved argument of date-fns#parseISO |
| 30 | `DATEFNS-009` | [app/timeline/page.tsx:164](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L164) | Unresolved argument of date-fns#parseISO |
| 31 | `DATEFNS-009` | [app/timeline/page.tsx:184](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L184) | Unresolved argument of date-fns#parseISO |
| 32 | `DATEFNS-009` | [app/timeline/page.tsx:188](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L188) | Unresolved argument of date-fns#parseISO |
| 33 | `DATEFNS-009` | [app/timeline/page.tsx:346](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L346) | Unresolved argument of date-fns#parseISO |
| 34 | `DATEFNS-009` | [app/timeline/page.tsx:347](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L347) | Unresolved argument of date-fns#parseISO |
| 35 | `DATEFNS-009` | [app/timeline/page.tsx:466](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L466) | A condition decides whether date-fns#parseISO runs |
| 36 | `DATEFNS-009` | [app/timeline/page.tsx:466](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L466) | A condition decides whether date-fns#parseISO runs |
| 37 | `DATEFNS-009` | [app/timeline/page.tsx:469](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L469) | A condition decides whether date-fns#parseISO runs |
| 38 | `DATEFNS-009` | [app/timeline/page.tsx:469](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/timeline/page.tsx#L469) | A condition decides whether date-fns#parseISO runs |
| 39 | `NEXT-HANDLER-001` | [app/api/tasks/\[id\]/route.ts:4](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/api/tasks/%5Bid%5D/route.ts#L4) | Unresolved result flow for PATCH |
| 40 | `NEXT-HANDLER-001` | [app/api/tasks/route.ts:4](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/api/tasks/route.ts#L4) | Unresolved result flow for GET |
| 41 | `NEXT-HANDLER-001` | [app/api/tasks/route.ts:21](https://github.com/bezaspace/chronos/blob/6ef5e9ab4000a1519ea3a71e592a46273d96665a/app/api/tasks/route.ts#L21) | Unresolved result flow for POST |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.5.14 | 0 | 22 | 3 | 53 |
| `date-fns` | 4.1.0 | 0 | 3 | 38 | 0 |
| `react` | 19.2.4 | 0 | 23 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.1.11 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **48** | **41** | **53** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 0 | 15 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 23 | 0 |
| [`DATEFNS-010`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/addDays/index.ts#L53-L68) | 0 | 3 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 13 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 4 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 13 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 2 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 1 | 0 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 2 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 3 | 0 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 2 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 3 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 4 | 0 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 3 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 5 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@google/genai`, `@hookform/resolvers`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@types/better-sqlite3`, `@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `better-sqlite3`, `class-variance-authority`, `clsx`, `eslint`, `eslint-config-next`, `firebase-tools`, `lucide-react`, `motion`, `postcss`, `tailwind-merge`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bezaspace/chronos.git
cd chronos
git checkout 6ef5e9ab4000a1519ea3a71e592a46273d96665a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
