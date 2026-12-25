# Gustavo16378/stewer-agenda-app

The scan reported no problems. 44 of the 511 checks stayed open.

| | |
|---|---|
| Project | [Gustavo16378/stewer-agenda-app](https://github.com/Gustavo16378/stewer-agenda-app) |
| Commit | [`ffd603b`](https://github.com/Gustavo16378/stewer-agenda-app/tree/ffd603bffac8ac20fc9f1c274566edc35fab562a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 167 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 511 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 465 | The code follows the rule |
| Open | 44 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **511** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Gustavo16378__stewer-agenda-app.csv](Gustavo16378__stewer-agenda-app.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 41 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **44** | |

<details>
<summary>All 44 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [app/novo-agendamento/horario.tsx:78](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/app/novo-agendamento/horario.tsx#L78) | A condition decides whether date-fns/format#format runs |
| 2 | `DATEFNS-008` | [src/lib/datetime.ts:80](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/lib/datetime.ts#L80) | A condition decides whether date-fns/format#format runs |
| 3 | `DATEFNS-008` | [src/lib/datetime.ts:282](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/lib/datetime.ts#L282) | Unresolved argument of date-fns/format#format |
| 4 | `DATEFNS-008` | [src/lib/datetime.ts:297](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/lib/datetime.ts#L297) | Unresolved argument of date-fns/format#format |
| 5 | `DATEFNS-008` | [src/lib/datetime.ts:578](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/lib/datetime.ts#L578) | A condition decides whether date-fns/format#format runs |
| 6 | `DATEFNS-009` | [src/lib/datetime.ts:69](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/lib/datetime.ts#L69) | Unresolved argument of date-fns/parseISO#parseISO |
| 7 | `TQ-QUERY-002` | [app/\_layout.tsx:73](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/app/_layout.tsx#L73) | Cannot verify @tanstack/react-query#QueryClientProvider client |
| 8 | `TQ-QUERY-006` | [src/api/hooks.ts:65](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L65) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 9 | `TQ-QUERY-006` | [src/api/hooks.ts:73](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L73) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 10 | `TQ-QUERY-006` | [src/api/hooks.ts:141](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L141) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 11 | `TQ-QUERY-006` | [src/api/hooks.ts:168](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L168) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 12 | `TQ-QUERY-006` | [src/api/hooks.ts:176](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L176) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 13 | `TQ-QUERY-006` | [src/api/hooks.ts:246](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L246) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 14 | `TQ-QUERY-006` | [src/api/hooks.ts:263](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L263) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 15 | `TQ-QUERY-006` | [src/api/hooks.ts:276](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L276) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 16 | `TQ-QUERY-006` | [src/api/hooks.ts:284](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L284) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 17 | `TQ-QUERY-006` | [src/api/hooks.ts:306](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L306) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 18 | `TQ-QUERY-006` | [src/api/hooks.ts:405](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L405) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 19 | `TQ-QUERY-006` | [src/api/hooks.ts:442](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L442) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 20 | `TQ-QUERY-006` | [src/api/hooks.ts:468](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L468) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 21 | `TQ-QUERY-006` | [src/api/hooks.ts:476](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L476) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 22 | `TQ-QUERY-006` | [src/api/hooks.ts:532](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L532) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 23 | `TQ-QUERY-006` | [src/api/hooks.ts:541](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L541) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 24 | `TQ-QUERY-006` | [src/api/hooks.ts:577](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L577) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 25 | `TQ-QUERY-006` | [src/api/hooks.ts:588](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L588) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 26 | `TQ-QUERY-006` | [src/api/hooks.ts:595](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L595) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 27 | `TQ-QUERY-006` | [src/api/hooks.ts:605](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L605) | Cannot verify @tanstack/react-query#useInfiniteQuery queryKey |
| 28 | `TQ-QUERY-006` | [src/api/hooks.ts:624](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L624) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 29 | `TQ-QUERY-006` | [src/api/hooks.ts:648](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L648) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 30 | `TQ-QUERY-007` | [src/api/hooks.ts:695](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L695) | Cannot verify @tanstack/react-query#useQueries queries |
| 31 | `TQ-QUERY-007` | [src/api/hooks.ts:746](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L746) | Cannot verify @tanstack/react-query#useQueries queries |
| 32 | `TQ-QUERY-012` | [src/api/hooks.ts:168](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L168) | Cannot verify @tanstack/react-query#useQuery enabled |
| 33 | `TQ-QUERY-012` | [src/api/hooks.ts:246](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L246) | Cannot verify @tanstack/react-query#useQuery enabled |
| 34 | `TQ-QUERY-012` | [src/api/hooks.ts:263](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L263) | Cannot verify @tanstack/react-query#useQuery enabled |
| 35 | `TQ-QUERY-012` | [src/api/hooks.ts:306](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L306) | Cannot verify @tanstack/react-query#useQuery enabled |
| 36 | `TQ-QUERY-012` | [src/api/hooks.ts:405](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L405) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [src/api/hooks.ts:468](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L468) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [src/api/hooks.ts:476](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L476) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [src/api/hooks.ts:532](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L532) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [src/api/hooks.ts:541](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L541) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [src/api/hooks.ts:577](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L577) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [src/api/hooks.ts:624](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L624) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [src/api/hooks.ts:648](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L648) | Cannot verify @tanstack/react-query#useQuery enabled |
| 44 | `TQ-QUERY-012` | [src/api/hooks.ts:727](https://github.com/Gustavo16378/stewer-agenda-app/blob/ffd603bffac8ac20fc9f1c274566edc35fab562a/src/api/hooks.ts#L727) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.102.8 | 0 | 203 | 38 | 0 |
| `react` | 19.2.3 | 0 | 156 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 96 | 0 | 2 |
| `date-fns` | 4.4.0 | 0 | 10 | 6 | 0 |
| `react-dom` | 19.2.3 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **465** | **44** | **2** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 10 | 5 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 93 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 30 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 41 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 82 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 47 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 1 | 22 | 0 |
| [`TQ-QUERY-007`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 0 | 2 | 0 |
| [`TQ-QUERY-008`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L371-L377) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-011`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/parallel-queries.md#L31-L45) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 10 | 13 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 47 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 23 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `tailwindcss` 3.4.19 (rules cover 4.x).
- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@axe-core/playwright`, `@expo-google-fonts/inter`, `@expo-google-fonts/playfair-display`, `@playwright/test`, `@react-native-async-storage/async-storage`, `@testing-library/react-native`, `@types/jest`, `@types/react`, `eslint`, `eslint-config-expo`, `eslint-config-prettier`, `eslint-plugin-prettier`, `expo`, `expo-constants`, `expo-device`, `expo-font`, `expo-image`, `expo-image-manipulator`, `expo-image-picker`, `expo-linear-gradient`, `expo-linking`, `expo-notifications`, `expo-router`, `expo-secure-store`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `expo-updates`, `jest`, `jest-expo`, `nativewind`, `openapi-typescript`, `prettier`, `prettier-plugin-tailwindcss`, `puppeteer-core`, `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-web`, `react-native-worklets`, `react-test-renderer`, `subset-font`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Gustavo16378/stewer-agenda-app.git
cd stewer-agenda-app
git checkout ffd603bffac8ac20fc9f1c274566edc35fab562a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
