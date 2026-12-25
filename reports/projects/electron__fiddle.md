# electron/fiddle

The scan reported no problems. 12 of the 1,740 checks stayed open.

| | |
|---|---|
| Project | [electron/fiddle](https://github.com/electron/fiddle) |
| Commit | [`f6a0a81`](https://github.com/electron/fiddle/tree/f6a0a814b63da2868345ee05769cfbb0b1b16dd3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 758 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,740 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,489 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 239 | The rule does not concern this place or the installed version |
| **Total** | **1,740** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [electron__fiddle.csv](electron__fiddle.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 3 | It is added in a way that the source does not show completely. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-006` | [packages/app/src/renderer/features/versions/SearchSelect.tsx:104](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/app/src/renderer/features/versions/SearchSelect.tsx#L104) | Unresolved argument of react#use |
| 2 | `REACT-013` | [packages/app/src/renderer/shell/notifications.ts:78](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/app/src/renderer/shell/notifications.ts#L78) | Unresolved argument of react#useSyncExternalStore |
| 3 | `REACT-013` | [packages/app/src/renderer/store.ts:27](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/app/src/renderer/store.ts#L27) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-014` | [packages/app/src/renderer/shell/notifications.ts:78](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/app/src/renderer/shell/notifications.ts#L78) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-014` | [packages/app/src/renderer/store.ts:27](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/app/src/renderer/store.ts#L27) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-DOM-003` | [packages/app/src/ui/components/MenuBar.tsx:717](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/app/src/ui/components/MenuBar.tsx#L717) | Unresolved argument of react-dom#createPortal |
| 7 | `REACT-DOM-003` | [packages/app/src/ui/components/MenuBar.tsx:719](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/app/src/ui/components/MenuBar.tsx#L719) | A condition decides whether react-dom#createPortal runs |
| 8 | `REACT-I18NEXT-001` | [packages/app/src/i18n/renderer.test.tsx:13](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/app/src/i18n/renderer.test.tsx#L13) | Cannot verify react-i18next#I18nextProvider i18n |
| 9 | `REACT-I18NEXT-001` | [packages/app/src/renderer/editor/EditorPane.tsx:201](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/app/src/renderer/editor/EditorPane.tsx#L201) | Cannot verify react-i18next#I18nextProvider i18n |
| 10 | `REACT-I18NEXT-001` | [packages/app/src/renderer/main.tsx:41](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/app/src/renderer/main.tsx#L41) | Cannot verify react-i18next#I18nextProvider i18n |
| 11 | `VITEST-004` | [packages/core/tests/extract.test.ts:23](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/core/tests/extract.test.ts#L23) | A condition decides whether vitest#vi.doMock runs |
| 12 | `VITEST-004` | [packages/core/tests/extract.test.ts:27](https://github.com/electron/fiddle/blob/f6a0a814b63da2868345ee05769cfbb0b1b16dd3/packages/core/tests/extract.test.ts#L27) | A condition decides whether vitest#vi.doMock runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 833 | 0 | 237 |
| `zod` | 4.6.7 | 0 | 345 | 0 | 0 |
| `react` | 19.2.8 | 0 | 202 | 5 | 0 |
| `react-i18next` | 18.0.3 | 0 | 62 | 3 | 0 |
| `vitest` | 5.0.5 | 0 | 34 | 2 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 4 | 0 | 2 |
| `i18next` | 27.2.2 | 0 | 5 | 0 | 0 |
| `react-dom` | 19.2.8 | 0 | 2 | 2 | 0 |
| `vite` | 8.4.1 | 0 | 2 | 0 | 0 |
| **Total** | | **0** | **1,489** | **12** | **239** |

<details>
<summary>Results by rule (45 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 5 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 4 | 1 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 64 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 20 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 92 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 7 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 2 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 3 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 62 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 227 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 12 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 227 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 12 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 227 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 2 | 0 | 10 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 68 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 46 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 227 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 12 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 11 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 17 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 4 | 2 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 14 | 0 | 0 |
| [`ZOD-013`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2686-L2696) | 0 | 7 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 3 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 3 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 62 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 21 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 31 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 203 | 0 | 0 |

</details>

## Not covered

- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@electron-forge/cli`, `@electron-forge/maker-deb`, `@electron-forge/maker-msix`, `@electron-forge/maker-rpm`, `@electron-forge/maker-squirrel`, `@electron-forge/maker-zip`, `@electron-forge/plugin-fuses`, `@electron-forge/plugin-vite`, `@electron-forge/publisher-github`, `@electron-forge/shared-types`, `@electron-internal/extract-zip`, `@electron/asar`, `@electron/fuses`, `@electron/get`, `@eslint/js`, `@marshallofsound/ipc`, `@reforged/maker-appimage`, `@sentry/electron`, `@testing-library/dom`, `@types/debug`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/semver`, `@vitest/coverage-v8`, `debug`, `electron`, `env-paths`, `eslint`, `eslint-plugin-i18next`, `eslint-plugin-react-hooks`, `jiti`, `jsdom`, `monaco-editor`, `prettier`, `react-aria-components`, `semver`, `sfw`, `typescript`, `typescript-eslint`, `update-electron-app`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/electron/fiddle.git
cd fiddle
git checkout f6a0a814b63da2868345ee05769cfbb0b1b16dd3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
