# Andy-K-Sparklight/Alicorn

The scan reported no problems. 4 of the 181 checks stayed open.

| | |
|---|---|
| Project | [Andy-K-Sparklight/Alicorn](https://github.com/Andy-K-Sparklight/Alicorn), "That launcher of the block game, once with the magic of friendship." |
| Commit | [`2cdb0da`](https://github.com/Andy-K-Sparklight/Alicorn/tree/2cdb0da4f43fac61c583fb97d55a72041d5f598f) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 237 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 181 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 89 | The code follows the rule |
| Open | 4 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 88 | The rule does not concern this place or the installed version |
| **Total** | **181** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Andy-K-Sparklight__Alicorn.csv](Andy-K-Sparklight__Alicorn.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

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
| 1 | `REACT-013` | [src/renderer/services/proc.ts:163](https://github.com/Andy-K-Sparklight/Alicorn/blob/2cdb0da4f43fac61c583fb97d55a72041d5f598f/src/renderer/services/proc.ts#L163) | Unresolved argument of react#useSyncExternalStore |
| 2 | `REACT-013` | [src/renderer/services/proc.ts:180](https://github.com/Andy-K-Sparklight/Alicorn/blob/2cdb0da4f43fac61c583fb97d55a72041d5f598f/src/renderer/services/proc.ts#L180) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-014` | [src/renderer/services/proc.ts:163](https://github.com/Andy-K-Sparklight/Alicorn/blob/2cdb0da4f43fac61c583fb97d55a72041d5f598f/src/renderer/services/proc.ts#L163) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-014` | [src/renderer/services/proc.ts:180](https://github.com/Andy-K-Sparklight/Alicorn/blob/2cdb0da4f43fac61c583fb97d55a72041d5f598f/src/renderer/services/proc.ts#L180) | Unresolved argument of react#useSyncExternalStore |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react-i18next` | 17.0.15 | 0 | 0 | 0 | 83 |
| `react` | 19.3.0 | 0 | 53 | 4 | 0 |
| `@reduxjs/toolkit` | 2.12.0 | 0 | 25 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 10 | 0 | 2 |
| `i18next` | 26.4.2 | 0 | 0 | 0 | 3 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **89** | **4** | **88** |

<details>
<summary>Results by rule (27 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-008`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L520-L534) | 0 | 0 | 0 | 1 |
| [`I18NEXT-011`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L338-L367) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 6 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 19 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 25 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 4 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 79 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 1 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 5 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 5 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 5 | 0 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 5 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.4.2 (rules cover 27.x), `react-i18next` 17.0.15 (rules cover 18.x).
- **No matching code.** The rules for `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 68 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@electron/packager`, `@fontsource-variable/noto-sans`, `@fontsource-variable/noto-sans-sc`, `@fontsource-variable/nunito`, `@fontsource/maple-mono`, `@heroui/react`, `@heroui/styles`, `@napi-rs/cli`, `@rolldown/plugin-babel`, `@tailwindcss/vite`, `@types/fs-extra`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/tar-fs`, `@types/user-agents`, `babel-plugin-react-compiler`, `consola`, `cross-env`, `deep-freeze-es6`, `electron`, `electron-devtools-installer`, `electron-installer-dmg`, `electron-wix-msi`, `emittery`, `esbuild`, `execa`, `fast-xml-parser`, `fastest-levenshtein`, `framer-motion`, `fs-extra`, `get-port`, `i18next-browser-languagedetector`, `immer`, `jsr`, `lazy-value`, `logic-solver`, `lucide-react`, `mergician`, `nanoid`, `node-html-parser`, `node-stream-zip`, `p-event`, `p-limit`, `p-queue`, `react-redux`, `react-use`, `react-virtualized-auto-sizer`, `recharts`, `rust-just`, `semver`, `shx`, `tar-fs`, `throttleit`, `tsx`, `type-fest`, `typed-emitter`, `typescript`, `user-agents`, `v8-compile-cache`, `virtua`, `vite-plugin-remove-console`, `wouter`, `xvfb-maybe`, `yaml`, `zip-a-folder`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Andy-K-Sparklight/Alicorn.git
cd Alicorn
git checkout 2cdb0da4f43fac61c583fb97d55a72041d5f598f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
