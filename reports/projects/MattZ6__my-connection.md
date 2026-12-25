# MattZ6/my-connection

The scan reported no problems.

| | |
|---|---|
| Project | [MattZ6/my-connection](https://github.com/MattZ6/my-connection), "Understand your connection." |
| Commit | [`126bf28`](https://github.com/MattZ6/my-connection/tree/126bf282458c67b5ed5d89228c102ee8462f1761) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 186 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 186 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 186 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **186** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MattZ6__my-connection.csv](MattZ6__my-connection.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 130 | 0 | 0 |
| `react-i18next` | 18.0.4 | 0 | 55 | 0 | 0 |
| `i18next` | 27.2.16 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **186** | **0** | **0** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 28 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 12 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 86 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 55 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 35 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@expo-google-fonts/google-sans`, `@expo-google-fonts/roboto-mono`, `@expo/material-symbols`, `@expo/ui`, `@legendapp/list`, `@react-native-community/netinfo`, `@sentry/react-native`, `@types/react`, `expo`, `expo-application`, `expo-clipboard`, `expo-constants`, `expo-dev-client`, `expo-device`, `expo-font`, `expo-haptics`, `expo-intent-launcher`, `expo-linking`, `expo-localization`, `expo-location`, `expo-quick-actions`, `expo-router`, `expo-splash-screen`, `expo-status-bar`, `expo-symbols`, `expo-system-ui`, `react-native`, `react-native-mmkv`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-native-worklets`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MattZ6/my-connection.git
cd my-connection
git checkout 126bf282458c67b5ed5d89228c102ee8462f1761
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
