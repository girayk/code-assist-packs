# boostcamp-2020/Project09-B-Uber-Clone

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [boostcamp-2020/Project09-B-Uber-Clone](https://github.com/boostcamp-2020/Project09-B-Uber-Clone) |
| Commit | [`07a53a5`](https://github.com/boostcamp-2020/Project09-B-Uber-Clone/tree/07a53a548a5c32b94f39bed82195fb2389c1627a) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 128 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@testing-library/react`, `@testing-library/user-event`, `cookie-parser`, `cors`, `express`, `graphql`, `jsonwebtoken`, `mongoose`, `react`, `react-dom`, so their rules did not run.
- **No rule pack.** 107 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apollo/client`, `@babel/core`, `@googlemaps/js-api-loader`, `@pmmmwh/react-refresh-webpack-plugin`, `@storybook/addon-actions`, `@storybook/addon-essentials`, `@storybook/addon-knobs`, `@storybook/addon-links`, `@storybook/react`, `@svgr/webpack`, `@testing-library/jest-dom`, `@types/express`, `@types/google-map-react`, `@types/graphql`, `@types/jest`, `@types/js-cookie`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-redux`, `@types/react-router-dom`, `@types/styled-components`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `antd`, `antd-mobile`, `apollo-server-express`, `babel-eslint`, `babel-jest`, `babel-loader`, `babel-plugin-import`, `babel-plugin-named-asset-import`, `babel-preset-react-app`, `bcrypt`, `bfj`, `camelcase`, `case-sensitive-paths-webpack-plugin`, `cross-env`, `css-loader`, `debug`, `dotenv`, `dotenv-expand`, `eslint`, `eslint-config-prettier`, `eslint-config-react-app`, `eslint-plugin-flowtype`, `eslint-plugin-import`, `eslint-plugin-jest`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-testing-library`, `eslint-webpack-plugin`, `file-loader`, `formik`, `fs-extra`, `google-map-react`, `graphql-import`, `graphql-import-node`, `html-webpack-plugin`, `http-errors`, `identity-obj-proxy`, `jest`, `jest-circus`, `jest-resolve`, `jest-watch-typeahead`, `mini-css-extract-plugin`, `moment`, `morgan`, `nodemon`, `optimize-css-assets-webpack-plugin`, `pnp-webpack-plugin`, `postcss-flexbugs-fixes`, `postcss-loader`, `postcss-normalize`, `postcss-preset-env`, `postcss-safe-parser`, `prettier`, `react-app-polyfill`, `react-dev-utils`, `react-google-places-autocomplete`, `react-is`, `react-redux`, `react-refresh`, `react-router-dom`, `redux`, `redux-devtools-extension`, `resolve`, `resolve-url-loader`, `sass-loader`, `semver`, `style-loader`, `styled-components`, `subscriptions-transport-ws`, `terser-webpack-plugin`, `ts-node`, `ts-pnp`, `typescript`, `url-loader`, `web-vitals`, `webpack`, `webpack-dev-server`, `webpack-manifest-plugin`, `winston`, `winston-daily-rotate-file`, `workbox-webpack-plugin`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/boostcamp-2020/Project09-B-Uber-Clone.git
cd Project09-B-Uber-Clone
git checkout 07a53a548a5c32b94f39bed82195fb2389c1627a
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
