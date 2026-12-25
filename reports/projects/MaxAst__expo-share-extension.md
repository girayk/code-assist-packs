# MaxAst/expo-share-extension

The scan reported no problems. 12 of the 20 checks stayed open.

| | |
|---|---|
| Project | [MaxAst/expo-share-extension](https://github.com/MaxAst/expo-share-extension), "Expo config plugin to create an iOS share extension." |
| Commit | [`615b564`](https://github.com/MaxAst/expo-share-extension/tree/615b5642d5be2dac44588156d59ed14f1d8d1a16) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 29 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 20 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 8 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **20** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MaxAst__expo-share-extension.csv](MaxAst__expo-share-extension.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 10 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 2 | It is added in a way that the source does not show completely. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `VALIBOT-006` | [plugin/src/index.ts:79](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L79) | A condition decides whether valibot#parse runs |
| 2 | `VALIBOT-006` | [plugin/src/index.ts:83](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L83) | A condition decides whether valibot#parse runs |
| 3 | `VALIBOT-007` | [plugin/src/index.ts:51](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L51) | Cannot verify valibot#pipe ~run |
| 4 | `VALIBOT-007` | [plugin/src/index.ts:52](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L52) | Cannot verify valibot#pipe ~run |
| 5 | `VALIBOT-007` | [plugin/src/index.ts:53](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L53) | Cannot verify valibot#pipe ~run |
| 6 | `VALIBOT-007` | [plugin/src/index.ts:54](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L54) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [plugin/src/index.ts:59](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L59) | Cannot verify valibot#pipe ~run |
| 8 | `VALIBOT-008` | [plugin/src/index.ts:51](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L51) | Unresolved argument of valibot#pipe |
| 9 | `VALIBOT-008` | [plugin/src/index.ts:52](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L52) | Unresolved argument of valibot#pipe |
| 10 | `VALIBOT-008` | [plugin/src/index.ts:53](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L53) | Unresolved argument of valibot#pipe |
| 11 | `VALIBOT-008` | [plugin/src/index.ts:54](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L54) | Unresolved argument of valibot#pipe |
| 12 | `VALIBOT-008` | [plugin/src/index.ts:59](https://github.com/MaxAst/expo-share-extension/blob/615b5642d5be2dac44588156d59ed14f1d8d1a16/plugin/src/index.ts#L59) | Unresolved argument of valibot#pipe |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.1.0 | 0 | 1 | 12 | 0 |
| `react` | 19.1.0, 19.2.0 | 0 | 7 | 0 | 0 |
| **Total** | | **0** | **8** | **12** | **0** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 2 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 5 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 5 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/runtime`, `@types/react`, `@types/semver`, `eslint`, `eslint-config-expo`, `expo`, `expo-file-system`, `expo-font`, `expo-module-scripts`, `expo-modules-core`, `react-native`, `react-native-reanimated`, `react-native-worklets`, `release-it`, `semver`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MaxAst/expo-share-extension.git
cd expo-share-extension
git checkout 615b5642d5be2dac44588156d59ed14f1d8d1a16
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
