# EvanTrow/cloudflare-dns

The scan reported no problems. 6 of the 211 checks stayed open.

| | |
|---|---|
| Project | [EvanTrow/cloudflare-dns](https://github.com/EvanTrow/cloudflare-dns) |
| Commit | [`7b9c3da`](https://github.com/EvanTrow/cloudflare-dns/tree/7b9c3dac2283dccb129dd13d74bb0f2228f95e85) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 24 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 211 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 60 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 145 | The rule does not concern this place or the installed version |
| **Total** | **211** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [EvanTrow__cloudflare-dns.csv](EvanTrow__cloudflare-dns.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [web-app/src/lib/useRecords.tsx:17](https://github.com/EvanTrow/cloudflare-dns/blob/7b9c3dac2283dccb129dd13d74bb0f2228f95e85/web-app/src/lib/useRecords.tsx#L17) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-007` | [index.ts:118](https://github.com/EvanTrow/cloudflare-dns/blob/7b9c3dac2283dccb129dd13d74bb0f2228f95e85/index.ts#L118) | Cannot verify axios#default.put baseUrl, withXsrfToken |
| 3 | `AXIOS-009` | [web-app/src/lib/useRecords.tsx:17](https://github.com/EvanTrow/cloudflare-dns/blob/7b9c3dac2283dccb129dd13d74bb0f2228f95e85/web-app/src/lib/useRecords.tsx#L17) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 4 | `AXIOS-010` | [index.ts:118](https://github.com/EvanTrow/cloudflare-dns/blob/7b9c3dac2283dccb129dd13d74bb0f2228f95e85/index.ts#L118) | Cannot verify axios#default.put transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 5 | `AXIOS-012` | [web-app/src/lib/useRecords.tsx:17](https://github.com/EvanTrow/cloudflare-dns/blob/7b9c3dac2283dccb129dd13d74bb0f2228f95e85/web-app/src/lib/useRecords.tsx#L17) | Cannot verify axios#default.get validateStatus |
| 6 | `AXIOS-013` | [index.ts:118](https://github.com/EvanTrow/cloudflare-dns/blob/7b9c3dac2283dccb129dd13d74bb0f2228f95e85/index.ts#L118) | Cannot verify axios#default.put validateStatus |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `axios` | 1.4.0 | 0 | 56 | 6 | 34 |
| `@tanstack/react-query` | 4.29.25 | 0 | 0 | 0 | 53 |
| `express` | 4.18.2 | 0 | 0 | 0 | 44 |
| `react` | 18.2.0 | 0 | 0 | 0 | 12 |
| `sequelize` | 6.32.1 | 0 | 3 | 0 | 0 |
| `cors` | 2.8.5 | 0 | 1 | 0 | 1 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 1 |
| `@testing-library/react` | 13.4.0 | 0 | 0 | 0 | 0 |
| `@testing-library/user-event` | 13.5.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **60** | **6** | **145** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 24 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 13 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 9 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 7 | 1 | 6 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 1 | 6 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 13 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 9 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 1 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 0 | 1 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 3 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 23 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 0 | 1 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 14 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 5 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 6 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 0 | 0 | 13 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 0 | 0 | 4 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 0 | 0 | 4 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 0 | 4 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 0 | 13 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 0 | 4 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 0 | 4 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@tanstack/react-query` 4.29.25 (rules cover 5.x), `@testing-library/react` 13.4.0 (rules cover 16.x), `@testing-library/user-event` 13.5.0 (rules cover 14.x), `express` 4.18.2 (rules cover 5.x), `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x).
- **No rule pack.** 27 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@emotion/react`, `@emotion/styled`, `@fontsource/roboto`, `@mui/icons-material`, `@mui/lab`, `@mui/material`, `@testing-library/jest-dom`, `@types/jest`, `@types/node`, `@types/node-cron`, `@types/react`, `@types/react-dom`, `body-parser`, `dotenv`, `fs`, `ip-monitor`, `moment`, `node-cron`, `notistack`, `path`, `pretty-ms`, `react-router-dom`, `react-scripts`, `react-transition-group`, `sqlite3`, `typescript`, `web-vitals`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/EvanTrow/cloudflare-dns.git
cd cloudflare-dns
git checkout 7b9c3dac2283dccb129dd13d74bb0f2228f95e85
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
