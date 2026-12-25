# Afroza-Editor-Inc/Afroza-Campus

The scan reported no problems.

| | |
|---|---|
| Project | [Afroza-Editor-Inc/Afroza-Campus](https://github.com/Afroza-Editor-Inc/Afroza-Campus) |
| Commit | [`ba612cb`](https://github.com/Afroza-Editor-Inc/Afroza-Campus/tree/ba612cb63643576ee5d01d3dd368f57d78e400ba) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 217 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 296 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 284 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **296** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Afroza-Editor-Inc__Afroza-Campus.csv](Afroza-Editor-Inc__Afroza-Campus.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.1.0 | 0 | 284 | 0 | 0 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 11 |
| `graphql` | 16.13.2 | 0 | 0 | 0 | 1 |
| `axios` | 1.15.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **284** | **0** | **12** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-001`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/package.json#L28-L30) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 14 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 44 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 46 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 180 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 0 | 0 | 1 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 0 | 0 | 5 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 0 | 0 | 5 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `graphql` 16.13.2 (rules cover 17.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `axios` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@nestjs/core`, `@nestjs/graphql`, `graphql`, `jsonwebtoken`, `next`, `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 40 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@babel/core`, `@expo/vector-icons`, `@nestjs/common`, `@playwright/test`, `@react-navigation/bottom-tabs`, `@react-navigation/native`, `@react-navigation/native-stack`, `@storybook/addon-essentials`, `@storybook/react`, `@types/react`, `babel-preset-expo`, `bcrypt`, `expo`, `expo-av`, `expo-blur`, `expo-camera`, `expo-clipboard`, `expo-constants`, `expo-dev-client`, `expo-font`, `expo-haptics`, `expo-image-picker`, `expo-linear-gradient`, `expo-linking`, `expo-media-library`, `expo-notifications`, `expo-status-bar`, `phoenix`, `react-native`, `react-native-gesture-handler`, `react-native-keyboard-controller`, `react-native-pager-view`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-screens`, `react-native-worklets`, `reflect-metadata`, `rn-emoji-keyboard`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Afroza-Editor-Inc/Afroza-Campus.git
cd Afroza-Campus
git checkout ba612cb63643576ee5d01d3dd368f57d78e400ba
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
