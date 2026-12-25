# OdyseeTeam/odysee-frontend

The scan reported no problems. 5 of the 2,544 checks stayed open.

| | |
|---|---|
| Project | [OdyseeTeam/odysee-frontend](https://github.com/OdyseeTeam/odysee-frontend), "Explore a whole universe of videos on Odysee from regular people just like you!" |
| Commit | [`b092a74`](https://github.com/OdyseeTeam/odysee-frontend/tree/b092a747eee79dacd23001716da0aaebdf96b0a6) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,677 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,544 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 22 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2,517 | The rule does not concern this place or the installed version |
| **Total** | **2,544** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [OdyseeTeam__odysee-frontend.csv](OdyseeTeam__odysee-frontend.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RTK-009` | [ui/redux/reducers/blocked.ts:11](https://github.com/OdyseeTeam/odysee-frontend/blob/b092a747eee79dacd23001716da0aaebdf96b0a6/ui/redux/reducers/blocked.ts#L11) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 2 | `RTK-009` | [ui/redux/reducers/content.ts:24](https://github.com/OdyseeTeam/odysee-frontend/blob/b092a747eee79dacd23001716da0aaebdf96b0a6/ui/redux/reducers/content.ts#L24) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 3 | `RTK-009` | [ui/redux/reducers/shorts.ts:11](https://github.com/OdyseeTeam/odysee-frontend/blob/b092a747eee79dacd23001716da0aaebdf96b0a6/ui/redux/reducers/shorts.ts#L11) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 4 | `RTK-009` | [ui/redux/reducers/tags.ts:20](https://github.com/OdyseeTeam/odysee-frontend/blob/b092a747eee79dacd23001716da0aaebdf96b0a6/ui/redux/reducers/tags.ts#L20) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 5 | `RTK-015` | [ui/store.ts:37](https://github.com/OdyseeTeam/odysee-frontend/blob/b092a747eee79dacd23001716da0aaebdf96b0a6/ui/store.ts#L37) | Cannot verify @reduxjs/toolkit#configureStore devTools |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1 | 0 | 0 | 0 | 2,501 |
| `@reduxjs/toolkit` | 2.11.2 | 0 | 16 | 5 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 13 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 5 | 0 | 2 |
| `react-router` | 7.13.1 | 0 | 0 | 0 | 1 |
| `vite` | 8.0.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **22** | **5** | **2,517** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 0 | 0 | 3 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 0 | 2 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 46 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 43 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 0 | 11 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 6 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 858 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 169 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 1,358 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 0 | 4 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 0 | 12 |
| [`REACT-ROUTER-001`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/package.json#L136-L138) | 0 | 0 | 0 | 1 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 4 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 4 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 4 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 4 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 0 | 1 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `react-router` 7.13.1 (rules cover 8.x).
- **No rule pack.** 110 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/language`, `@codemirror/legacy-modes`, `@codemirror/state`, `@codemirror/theme-one-dark`, `@codemirror/view`, `@emotion/react`, `@emotion/styled`, `@hello-pangea/dnd`, `@koa/router`, `@mui/material`, `@permaweb/aoconnect`, `@playwright/test`, `@sentry/react`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@ungap/from-entries`, `@videojs/react`, `@vitejs/plugin-legacy`, `@wanderapp/connect`, `arconnect`, `arweave`, `autoprefixer`, `buffer`, `classnames`, `codemirror`, `concurrently`, `country-data`, `cross-env`, `crypto-js`, `css-doodle`, `dat.gui`, `dayjs`, `dom-scroll-into-view`, `dotenv-defaults`, `emoji-dictionary`, `events`, `firebase`, `global`, `hast-util-sanitize`, `hls.js`, `humanize-duration`, `imagesloaded`, `koa`, `koa-logger`, `koa-send`, `koa-static`, `lbry-format`, `localforage`, `lodash-es`, `mammoth`, `match-sorter`, `mime-types`, `mysql`, `odysee-media-usagi`, `p2p-media-loader-hlsjs`, `parse-duration`, `parse-entities`, `player.js`, `postcss`, `postcss-rtl`, `process`, `proxy-polyfill`, `qrcode.react`, `rc-progress`, `re-reselect`, `react-color`, `react-confetti`, `react-datepicker`, `react-draggable`, `react-google-recaptcha`, `react-image-crop`, `react-is`, `react-markdown`, `react-modal`, `react-paginate`, `react-redux`, `react-router-dom`, `react-scan`, `react-top-loading-bar`, `redux`, `redux-persist`, `redux-persist-transform-compress`, `redux-persist-transform-filter`, `redux-state-sync`, `rehype-sanitize`, `remark`, `remark-breaks`, `remark-emoji`, `remark-frontmatter`, `remark-gfm`, `remove-markdown`, `reselect`, `rss`, `sass`, `semver`, `stream-to-blob-url`, `strip-markdown`, `tempy`, `terser`, `three-full`, `tiny-relative-date`, `tus-js-client`, `twemoji`, `typescript`, `ua-parser-js`, `unist-util-visit`, `uuid`, `vite-plus`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/OdyseeTeam/odysee-frontend.git
cd odysee-frontend
git checkout b092a747eee79dacd23001716da0aaebdf96b0a6
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
