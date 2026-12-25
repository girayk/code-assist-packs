# FaranMustafa/next-auth-ts-boilerplate

The scan reported no problems. 16 of the 114 checks stayed open.

| | |
|---|---|
| Project | [FaranMustafa/next-auth-ts-boilerplate](https://github.com/FaranMustafa/next-auth-ts-boilerplate) |
| Commit | [`a2155d1`](https://github.com/FaranMustafa/next-auth-ts-boilerplate/tree/a2155d16137af333b3265c50374ab13123688a0c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 16 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 114 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 92 | The rule does not concern this place or the installed version |
| **Total** | **114** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FaranMustafa__next-auth-ts-boilerplate.csv](FaranMustafa__next-auth-ts-boilerplate.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [src/services/index.ts:37](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L37) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 2 | `AXIOS-005` | [src/services/index.ts:54](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L54) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 3 | `AXIOS-005` | [src/services/index.ts:71](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L71) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 4 | `AXIOS-005` | [src/services/index.ts:88](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L88) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 5 | `AXIOS-005` | [src/services/index.ts:105](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L105) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 6 | `AXIOS-008` | [src/services/index.ts:37](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L37) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 7 | `AXIOS-008` | [src/services/index.ts:54](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L54) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 8 | `AXIOS-008` | [src/services/index.ts:71](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L71) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 9 | `AXIOS-008` | [src/services/index.ts:88](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L88) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 10 | `AXIOS-008` | [src/services/index.ts:105](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L105) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 11 | `AXIOS-011` | [src/services/index.ts:37](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L37) | Cannot verify axios#default.request validateStatus |
| 12 | `AXIOS-011` | [src/services/index.ts:54](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L54) | Cannot verify axios#default.request validateStatus |
| 13 | `AXIOS-011` | [src/services/index.ts:71](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L71) | Cannot verify axios#default.request validateStatus |
| 14 | `AXIOS-011` | [src/services/index.ts:88](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L88) | Cannot verify axios#default.request validateStatus |
| 15 | `AXIOS-011` | [src/services/index.ts:105](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/services/index.ts#L105) | Cannot verify axios#default.request validateStatus |
| 16 | `NEXTAUTH-002` | [src/app/api/auth/\[...nextauth\]/route.ts:5](https://github.com/FaranMustafa/next-auth-ts-boilerplate/blob/a2155d16137af333b3265c50374ab13123688a0c/src/app/api/auth/%5B...nextauth%5D/route.ts#L5) | Cannot verify next-auth#default providers |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 14.1.4 | 0 | 0 | 0 | 90 |
| `axios` | 1.6.8 | 0 | 5 | 15 | 0 |
| `next-auth` | 4.24.7 | 0 | 1 | 1 | 0 |
| `react` | 18.2.0 | 0 | 0 | 0 | 2 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.3 | 0 | 0 | 0 | 0 |
| `yup` | 1.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6** | **16** | **92** |

<details>
<summary>Results by rule (32 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 5 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 5 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 5 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 5 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 20 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 0 | 0 | 3 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 20 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 6 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 0 | 0 | 3 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 0 | 0 | 2 |
| [`NEXT-HANDLER-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/route-modules/app-route/module.ts#L504-L520) | 0 | 0 | 0 | 2 |
| [`NEXT-IMAGE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/image.mdx#L104-L118) | 0 | 0 | 0 | 2 |
| [`NEXT-ISR-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/09-revalidating.mdx#L119-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 0 | 0 | 1 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 0 | 0 | 3 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 0 | 0 | 9 |
| [`NEXT-RUNTIME-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/07-edge.mdx#L146-L165) | 0 | 0 | 0 | 2 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 4 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`NEXTAUTH-002`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/core/lib/assert.ts#L93-L101) | 0 | 0 | 1 | 0 |
| [`NEXTAUTH-005`](https://github.com/nextauthjs/next-auth/blob/d857eec560fb99c8b18d3b22a2693b849a62d1c3/packages/next-auth/src/next/index.ts#L166-L231) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `next` 14.1.4 (rules cover 16.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `tailwindcss` 3.4.3 (rules cover 4.x).
- **No matching code.** The rules for `yup` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@types/react`, `@types/react-dom`, `autoprefixer`, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-unused-imports`, `formik`, `husky`, `postcss`, `prettier`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FaranMustafa/next-auth-ts-boilerplate.git
cd next-auth-ts-boilerplate
git checkout a2155d16137af333b3265c50374ab13123688a0c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
