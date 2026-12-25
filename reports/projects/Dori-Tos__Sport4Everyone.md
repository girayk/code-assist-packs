# Dori-Tos/Sport4Everyone

The scan reported no problems. 3 of the 151 checks stayed open.

| | |
|---|---|
| Project | [Dori-Tos/Sport4Everyone](https://github.com/Dori-Tos/Sport4Everyone) |
| Commit | [`de798f8`](https://github.com/Dori-Tos/Sport4Everyone/tree/de798f826f41242ccba02340ccbf6f81eb7a94d4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 63 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 151 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 72 | The code follows the rule |
| Open | 3 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 76 | The rule does not concern this place or the installed version |
| **Total** | **151** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Dori-Tos__Sport4Everyone.csv](Dori-Tos__Sport4Everyone.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **3** | |

<details>
<summary>All 3 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `TQ-QUERY-012` | [app/(tabs)/contacts.tsx:19](https://github.com/Dori-Tos/Sport4Everyone/blob/de798f826f41242ccba02340ccbf6f81eb7a94d4/app/%28tabs%29/contacts.tsx#L19) | Cannot verify @tanstack/react-query#useQuery enabled |
| 2 | `TQ-QUERY-012` | [components/pages/ReservationsPopup.tsx:45](https://github.com/Dori-Tos/Sport4Everyone/blob/de798f826f41242ccba02340ccbf6f81eb7a94d4/components/pages/ReservationsPopup.tsx#L45) | Cannot verify @tanstack/react-query#useQuery enabled |
| 3 | `TQ-QUERY-012` | [components/pages/ReservationsPopup.tsx:51](https://github.com/Dori-Tos/Sport4Everyone/blob/de798f826f41242ccba02340ccbf6f81eb7a94d4/components/pages/ReservationsPopup.tsx#L51) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.77.0 | 0 | 72 | 3 | 0 |
| `zod` | 3.25.28 | 0 | 0 | 0 | 54 |
| `react` | 18.2.0 | 0 | 0 | 0 | 22 |
| `react-dom` | 18.2.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **72** | **3** | **76** |

<details>
<summary>Results by rule (16 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 11 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 11 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 4 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 15 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 7 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 13 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 9 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 32 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.2.0 (rules cover 19.x), `react-dom` 18.2.0 (rules cover 19.x), `zod` 3.25.28 (rules cover 4.x).
- **No rule pack.** 32 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@expo/vector-icons`, `@react-native-async-storage/async-storage`, `@react-native-community/datetimepicker`, `@react-native-picker/picker`, `@react-navigation/bottom-tabs`, `@react-navigation/native`, `@types/jest`, `@types/react`, `@types/react-test-renderer`, `expo`, `expo-blur`, `expo-constants`, `expo-font`, `expo-haptics`, `expo-linking`, `expo-router`, `expo-splash-screen`, `expo-status-bar`, `expo-system-ui`, `expo-web-browser`, `jest`, `jest-expo`, `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-web`, `react-native-webview`, `react-test-renderer`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Dori-Tos/Sport4Everyone.git
cd Sport4Everyone
git checkout de798f826f41242ccba02340ccbf6f81eb7a94d4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
