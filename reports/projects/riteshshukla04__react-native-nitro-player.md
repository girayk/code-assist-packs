# riteshshukla04/react-native-nitro-player

The scan reported no problems.

| | |
|---|---|
| Project | [riteshshukla04/react-native-nitro-player](https://github.com/riteshshukla04/react-native-nitro-player) |
| Commit | [`99e824d`](https://github.com/riteshshukla04/react-native-nitro-player/tree/99e824d6e2ef08ff66ef15b7a17c2cb079ebaa24) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 129 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 36 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 36 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **36** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [riteshshukla04__react-native-nitro-player.csv](riteshshukla04__react-native-nitro-player.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.3, 19.3.0 | 0 | 36 | 0 | 0 |
| `openai` | 7.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **36** | **0** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 24 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `openai` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `next`, `react`, `react-dom`, `tailwindcss`, so their rules did not run.
- **No rule pack.** 55 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@babel/preset-react`, `@babel/preset-typescript`, `@babel/runtime`, `@jamesacarr/eslint-formatter-github-actions`, `@opennextjs/cloudflare`, `@react-native-community/cli`, `@react-native-community/cli-platform-android`, `@react-native-community/cli-platform-ios`, `@react-native-harness/platform-android`, `@react-native-harness/platform-apple`, `@react-native/babel-preset`, `@react-native/eslint-config`, `@react-native/jest-preset`, `@react-native/metro-config`, `@react-native/new-app-screen`, `@react-native/typescript-config`, `@react-navigation/bottom-tabs`, `@react-navigation/native`, `@release-it-plugins/workspaces`, `@release-it/bumper`, `@release-it/conventional-changelog`, `@tailwindcss/postcss`, `@types/bun`, `@types/jest`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-test-renderer`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `fumadocs-core`, `fumadocs-mdx`, `fumadocs-ui`, `jest`, `nitro-core`, `nitro-ui-cli`, `nitro-ui-core`, `nitro-ui-renderer`, `nitro-ui-runtime`, `nitrogen`, `postcss`, `prettier`, `react-native`, `react-native-audio-pro`, `react-native-harness`, `react-native-nitro-modules`, `react-native-safe-area-context`, `react-native-screens`, `react-test-renderer`, `release-it`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/riteshshukla04/react-native-nitro-player.git
cd react-native-nitro-player
git checkout 99e824d6e2ef08ff66ef15b7a17c2cb079ebaa24
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
