# M6K4N9R/holistic-healing

The scan reported no problems. 11 of the 240 checks stayed open.

| | |
|---|---|
| Project | [M6K4N9R/holistic-healing](https://github.com/M6K4N9R/holistic-healing) |
| Commit | [`fd88020`](https://github.com/M6K4N9R/holistic-healing/tree/fd8802080ad5e78ccfc08eeddb8a61755873d510) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 47 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 240 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 80 | The code follows the rule |
| Open | 11 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 149 | The rule does not concern this place or the installed version |
| **Total** | **240** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [M6K4N9R__holistic-healing.csv](M6K4N9R__holistic-healing.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| An export or result cannot be read | 6 | Another function builds it. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The call cannot be followed | 2 | It is passed around, chosen at run time or written in a form that Code Assist does not follow. |
| **Total** | **11** | |

<details>
<summary>All 11 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:2](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/app/api/auth/%5B...nextauth%5D/route.ts#L2) | Unresolved entry GET |
| 2 | `NEXT-HANDLER-001` | [app/api/auth/\[...nextauth\]/route.ts:2](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/app/api/auth/%5B...nextauth%5D/route.ts#L2) | Unresolved entry POST |
| 3 | `NEXT-HANDLER-001` | [app/api/treatments/\[slug\]/route.ts:5](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/app/api/treatments/%5Bslug%5D/route.ts#L5) | Unresolved result flow for GET |
| 4 | `NEXT-HANDLER-001` | [app/api/treatments/route.ts:6](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/app/api/treatments/route.ts#L6) | Unresolved result flow for GET |
| 5 | `NEXT-IMAGE-001` | [app/treatments/\[slug\]/page.tsx:119](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/app/treatments/%5Bslug%5D/page.tsx#L119) | Cannot verify next/image#default width, height |
| 6 | `NEXT-IMAGE-001` | [components/UserTopBar.tsx:54](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/components/UserTopBar.tsx#L54) | Cannot verify next/image#default width, height |
| 7 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:2](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/app/api/auth/%5B...nextauth%5D/route.ts#L2) | Unresolved entry GET |
| 8 | `NEXT-ISR-001` | [app/api/auth/\[...nextauth\]/route.ts:2](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/app/api/auth/%5B...nextauth%5D/route.ts#L2) | Unresolved entry POST |
| 9 | `NEXT-ISR-001` | [app/api/treatments/\[slug\]/route.ts:5](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/app/api/treatments/%5Bslug%5D/route.ts#L5) | Unsupported invocation path |
| 10 | `NEXT-ISR-001` | [app/api/treatments/route.ts:6](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/app/api/treatments/route.ts#L6) | Unsupported invocation path |
| 11 | `NEXT-LINK-001` | [components/UserTopBar.tsx:77](https://github.com/M6K4N9R/holistic-healing/blob/fd8802080ad5e78ccfc08eeddb8a61755873d510/components/UserTopBar.tsx#L77) | Cannot verify next/link#default href, as |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 16.1.1 | 0 | 54 | 11 | 143 |
| `zod` | 4.2.1 | 0 | 11 | 0 | 0 |
| `react` | 19.2.3 | 0 | 10 | 0 | 0 |
| `mongoose` | 8.20.4 | 0 | 0 | 0 | 5 |
| `react-hook-form` | 7.69.0 | 0 | 5 | 0 | 0 |
| `next-auth` | 5.0.0-beta.30 | 0 | 0 | 0 | 1 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **80** | **11** | **149** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 0 | 0 | 3 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 0 | 0 | 1 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 7 | 0 | 50 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 7 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 57 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 4 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 3 | 0 | 2 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 3 | 0 | 0 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 4 | 0 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 2 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 4 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 10 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 5 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 13 | 0 | 2 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 4 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 8 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 4 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 5 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 3 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 8 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `mongoose` 8.20.4 (rules cover 9.x), `next-auth` 5.0.0-beta.30 (rules cover 4.x), `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@auth/mongodb-adapter`, `@emotion/react`, `@emotion/styled`, `@heroicons/react`, `@hookform/resolvers`, `@internationalized/date`, `@mui/material`, `@nextui-org/calendar`, `@nextui-org/react`, `@types/node`, `autoprefixer`, `class-variance-authority`, `clsx`, `eslint-config-next`, `lucide-react`, `mongodb`, `next-cloudinary`, `postcss`, `sonner`, `styled-components`, `swr`, `tailwind-merge`, `tailwind-variants`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/M6K4N9R/holistic-healing.git
cd holistic-healing
git checkout fd8802080ad5e78ccfc08eeddb8a61755873d510
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
