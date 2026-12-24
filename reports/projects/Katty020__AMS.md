# Katty020/AMS

The scan reported no problems. 23 of the 128 checks stayed open.

| | |
|---|---|
| Project | [Katty020/AMS](https://github.com/Katty020/AMS) |
| Commit | [`360d486`](https://github.com/Katty020/AMS/tree/360d48696d8763aa677fe78cfc534336500da769) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 22 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 128 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 75 | The rule does not concern this place or the installed version |
| **Total** | **128** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Katty020__AMS.csv](Katty020__AMS.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 22 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| The rendered output cannot be read | 1 | It comes from other components or from a condition. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [pages/admin/dashboard.tsx:12](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/admin/dashboard.tsx#L12) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-006` | [pages/student/\[id\].tsx:12](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/student/%5Bid%5D.tsx#L12) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 3 | `AXIOS-009` | [pages/admin/dashboard.tsx:12](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/admin/dashboard.tsx#L12) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 4 | `AXIOS-009` | [pages/student/\[id\].tsx:12](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/student/%5Bid%5D.tsx#L12) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 5 | `AXIOS-012` | [pages/admin/dashboard.tsx:12](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/admin/dashboard.tsx#L12) | Cannot verify axios#default.get validateStatus |
| 6 | `AXIOS-012` | [pages/student/\[id\].tsx:12](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/student/%5Bid%5D.tsx#L12) | Cannot verify axios#default.get validateStatus |
| 7 | `JWT-001` | [pages/api/login.ts:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/api/login.ts#L23) | Unresolved argument of jsonwebtoken#default.sign |
| 8 | `JWT-001` | [pages/login.tsx:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/login.tsx#L23) | Unresolved argument of jsonwebtoken#default.sign |
| 9 | `JWT-002` | [pages/api/login.ts:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/api/login.ts#L23) | Unresolved argument of jsonwebtoken#default.sign |
| 10 | `JWT-002` | [pages/login.tsx:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/login.tsx#L23) | Unresolved argument of jsonwebtoken#default.sign |
| 11 | `JWT-006` | [pages/api/login.ts:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/api/login.ts#L23) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 12 | `JWT-006` | [pages/login.tsx:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/login.tsx#L23) | Cannot verify jsonwebtoken#default.sign expiresInSeconds |
| 13 | `JWT-007` | [pages/api/login.ts:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/api/login.ts#L23) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 14 | `JWT-007` | [pages/login.tsx:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/login.tsx#L23) | Cannot verify jsonwebtoken#default.sign expiresInMinutes, notBeforeInMinutes, notBeforeInSeconds, headers |
| 15 | `JWT-008` | [pages/api/login.ts:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/api/login.ts#L23) | Cannot verify jsonwebtoken#default.sign algorithm |
| 16 | `JWT-008` | [pages/login.tsx:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/login.tsx#L23) | Cannot verify jsonwebtoken#default.sign algorithm |
| 17 | `JWT-011` | [pages/api/login.ts:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/api/login.ts#L23) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 18 | `JWT-011` | [pages/login.tsx:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/login.tsx#L23) | Cannot verify jsonwebtoken#default.sign noTimestamp |
| 19 | `JWT-012` | [pages/api/login.ts:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/api/login.ts#L23) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 20 | `JWT-012` | [pages/login.tsx:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/login.tsx#L23) | Cannot verify jsonwebtoken#default.sign mutatePayload, allowInsecureKeySizes, allowInvalidAsymmetricKeyTypes |
| 21 | `JWT-015` | [pages/api/login.ts:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/api/login.ts#L23) | Cannot verify jsonwebtoken#default.sign header |
| 22 | `JWT-015` | [pages/login.tsx:23](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/login.tsx#L23) | Cannot verify jsonwebtoken#default.sign header |
| 23 | `NEXT-SCRIPT-001` | [pages/login.tsx:1](https://github.com/Katty020/AMS/blob/360d48696d8763aa677fe78cfc534336500da769/pages/login.tsx#L1) | Unsupported view flow |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `next` | 15.0.3 | 0 | 20 | 1 | 68 |
| `axios` | 1.7.7 | 0 | 6 | 6 | 4 |
| `jsonwebtoken` | 9.0.2 | 0 | 0 | 16 | 0 |
| `react` | 19.0.0-rc-66855b96-20241106 | 0 | 4 | 0 | 0 |
| `sequelize` | 6.37.5 | 0 | 0 | 0 | 3 |
| `mysql2` | 3.11.4 | 0 | 0 | 0 | 0 |
| `react-dom` | 19.0.0-rc-66855b96-20241106 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **30** | **23** | **75** |

<details>
<summary>Results by rule (46 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 4 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 2 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 2 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 2 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 0 | 2 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 2 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 0 | 2 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 0 | 2 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 0 | 2 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 0 | 2 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 0 | 2 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 20 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 1 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 20 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 0 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-DYN-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 1 | 0 | 0 |
| [`NEXT-DYN-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 1 | 0 | 0 |
| [`NEXT-DYN-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/shared/lib/router/utils/sorted-routes.ts#L75-L202) | 0 | 1 | 0 | 0 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-API`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 6 |
| [`NEXT-EXPORT-SSR`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 5 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 0 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 1 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 2 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-PAGES-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/02-pages/03-building-your-application/03-data-fetching/02-get-static-paths.mdx#L97-L103) | 0 | 5 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 2 | 0 | 0 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 2 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 3 | 1 | 2 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `mysql2`, `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcrypt`, `@types/jsonwebtoken`, `@types/node`, `@types/react`, `@types/react-dom`, `bcrypt`, `bcryptjs`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Katty020/AMS.git
cd AMS
git checkout 360d48696d8763aa677fe78cfc534336500da769
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
