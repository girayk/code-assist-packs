# gengyue2468/komari-theme-carbon

The scan reported no problems. 4 of the 224 checks stayed open.

| | |
|---|---|
| Project | [gengyue2468/komari-theme-carbon](https://github.com/gengyue2468/komari-theme-carbon), "IBM Carbon + IBM Plex theme for Komari Monitor" |
| Commit | [`5183f7e`](https://github.com/gengyue2468/komari-theme-carbon/tree/5183f7e81b3c54b575ef3030556fc31d24afda98) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 43 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 224 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 204 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 16 | The rule does not concern this place or the installed version |
| **Total** | **224** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [gengyue2468__komari-theme-carbon.csv](gengyue2468__komari-theme-carbon.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **4** | |

<details>
<summary>All 4 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-QUERY-006` | [app/components/LoadChart.tsx:391](https://github.com/gengyue2468/komari-theme-carbon/blob/5183f7e81b3c54b575ef3030556fc31d24afda98/app/components/LoadChart.tsx#L391) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 2 | `TQ-QUERY-006` | [app/components/PingChart.tsx:258](https://github.com/gengyue2468/komari-theme-carbon/blob/5183f7e81b3c54b575ef3030556fc31d24afda98/app/components/PingChart.tsx#L258) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 3 | `TQ-QUERY-012` | [app/routes/home.tsx:135](https://github.com/gengyue2468/komari-theme-carbon/blob/5183f7e81b3c54b575ef3030556fc31d24afda98/app/routes/home.tsx#L135) | Cannot verify @tanstack/react-query#useQuery enabled |
| 4 | `VITE-007` | [vite.config.ts:5](https://github.com/gengyue2468/komari-theme-carbon/blob/5183f7e81b3c54b575ef3030556fc31d24afda98/vite.config.ts#L5) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8 | 0 | 173 | 0 | 0 |
| `@tanstack/react-query` | 5.101.4 | 0 | 26 | 3 | 0 |
| `react-i18next` | 17.0.11 | 0 | 0 | 0 | 14 |
| `zustand` | 5.0.14 | 0 | 4 | 0 | 0 |
| `i18next` | 26.3.6 | 0 | 0 | 0 | 2 |
| `vite` | 8.1.5 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.2.8 | 0 | 0 | 0 | 0 |
| `react-router` | 8.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **204** | **4** | **16** |

<details>
<summary>Results by rule (23 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 27 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 57 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 84 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 14 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 2 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 2 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 3 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.3.6 (rules cover 27.x), `react-i18next` 17.0.11 (rules cover 18.x).
- **No matching code.** The rules for `react-dom`, `react-router` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 24 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@carbon/charts`, `@carbon/charts-react`, `@carbon/icons-react`, `@carbon/react`, `@carbon/styles`, `@ibm/plex`, `@react-router/dev`, `@react-router/node`, `@react-router/serve`, `@types/archiver`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-simple-maps`, `archiver`, `country-flag-icons`, `isbot`, `react-fast-marquee`, `react-is`, `react-simple-maps`, `sass`, `sass-embedded`, `typescript`, `world-countries`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/gengyue2468/komari-theme-carbon.git
cd komari-theme-carbon
git checkout 5183f7e81b3c54b575ef3030556fc31d24afda98
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
