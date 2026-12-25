# namanh1909/ecommerce-app

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [namanh1909/ecommerce-app](https://github.com/namanh1909/ecommerce-app) |
| Commit | [`a16057a`](https://github.com/namanh1909/ecommerce-app/tree/a16057aac311e0fd2d546a246dbc4789db9f7cc1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 229 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@reduxjs/toolkit`, `@tanstack/react-query`, `axios`, `i18next`, `react`, `react-hook-form`, `react-i18next`, `yup`, `zod`, so their rules did not run.
- **No rule pack.** 68 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@babel/runtime`, `@hookform/resolvers`, `@react-native-community/async-storage`, `@react-native-community/netinfo`, `@react-native-masked-view/masked-view`, `@react-native/babel-preset`, `@react-native/eslint-config`, `@react-native/metro-config`, `@react-native/typescript-config`, `@react-navigation/bottom-tabs`, `@react-navigation/native`, `@react-navigation/stack`, `@testing-library/jest-native`, `@testing-library/react-native`, `@types/jest`, `@types/lodash`, `@types/node`, `@types/ramda`, `@types/react`, `@types/react-navigation`, `@types/react-test-renderer`, `@types/seamless-immutable`, `@typescript-eslint/parser`, `babel-jest`, `babel-plugin-inline-dotenv`, `babel-plugin-module-resolver`, `babel-plugin-root-import`, `dotenv`, `eslint`, `eslint-config-airbnb`, `eslint-config-airbnb-typescript`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `jest`, `jwt-decode`, `ky`, `lodash`, `patch-package`, `prettier`, `ramda`, `react-fast-compare`, `react-native`, `react-native-config`, `react-native-device-info`, `react-native-fbsdk-next`, `react-native-gesture-handler`, `react-native-mmkv`, `react-native-permissions`, `react-native-portalize`, `react-native-reanimated`, `react-native-root-siblings`, `react-native-safe-area-context`, `react-native-screens`, `react-native-svg`, `react-redux`, `react-test-renderer`, `reactotron-react-native`, `reactotron-react-native-mmkv`, `reactotron-react-query`, `reactotron-redux`, `reactotron-redux-saga`, `redux-persist`, `redux-saga`, `seamless-immutable`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/namanh1909/ecommerce-app.git
cd ecommerce-app
git checkout a16057aac311e0fd2d546a246dbc4789db9f7cc1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
