# Pelski/ytzero

The scan reported no problems. 22 of the 1,538 checks stayed open.

| | |
|---|---|
| Project | [Pelski/ytzero](https://github.com/Pelski/ytzero) |
| Commit | [`f788a39`](https://github.com/Pelski/ytzero/tree/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,236 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,538 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,515 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **1,538** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Pelski__ytzero.csv](Pelski__ytzero.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [ui/src/components/ui/FloatingPopover.tsx:80](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/ui/FloatingPopover.tsx#L80) | A condition decides whether react#createElement runs |
| 2 | `REACT-001` | [ui/src/components/ui/Layout.tsx:17](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/ui/Layout.tsx#L17) | Unresolved argument of react#createElement |
| 3 | `REACT-002` | [ui/src/components/ui/FloatingPopover.tsx:80](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/ui/FloatingPopover.tsx#L80) | A condition decides whether react#cloneElement runs |
| 4 | `REACT-002` | [ui/src/components/ui/Popover.tsx:90](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/ui/Popover.tsx#L90) | A condition decides whether react#cloneElement runs |
| 5 | `REACT-007` | [ui/src/components/settings/SettingsDisplayView.tsx:28](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/settings/SettingsDisplayView.tsx#L28) | A condition decides whether react#lazy runs |
| 6 | `REACT-013` | [ui/src/playerSleepTimer.ts:99](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/playerSleepTimer.ts#L99) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-013` | [ui/src/useMediaQuery.ts:10](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/useMediaQuery.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-014` | [ui/src/playerSleepTimer.ts:99](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/playerSleepTimer.ts#L99) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-016` | [ui/src/app-shell/SidebarSubscriptions.tsx:34](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/app-shell/SidebarSubscriptions.tsx#L34) | Unresolved argument of react#useEffect |
| 10 | `REACT-016` | [ui/src/components/AuthSettings.tsx:60](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/AuthSettings.tsx#L60) | Unresolved argument of react#useEffect |
| 11 | `REACT-016` | [ui/src/components/DownloadAutomation.tsx:53](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/DownloadAutomation.tsx#L53) | Unresolved argument of react#useEffect |
| 12 | `REACT-016` | [ui/src/pages/ArchivePage.tsx:27](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/pages/ArchivePage.tsx#L27) | Unresolved argument of react#useEffect |
| 13 | `REACT-016` | [ui/src/pages/FollowedPlaylistsPage.tsx:58](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/pages/FollowedPlaylistsPage.tsx#L58) | Unresolved argument of react#useEffect |
| 14 | `REACT-016` | [ui/src/pages/LikedPage.tsx:40](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/pages/LikedPage.tsx#L40) | Unresolved argument of react#useEffect |
| 15 | `REACT-016` | [ui/src/pages/ShortsPage.tsx:72](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/pages/ShortsPage.tsx#L72) | Unresolved argument of react#useEffect |
| 16 | `REACT-016` | [ui/src/pages/WatchlistPage.tsx:90](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/pages/WatchlistPage.tsx#L90) | Unresolved argument of react#useEffect |
| 17 | `REACT-DOM-003` | [ui/src/components/ProfileMenu.tsx:284](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/ProfileMenu.tsx#L284) | A condition decides whether react-dom#createPortal runs |
| 18 | `REACT-DOM-003` | [ui/src/components/ProfileMenu.tsx:303](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/ProfileMenu.tsx#L303) | A condition decides whether react-dom#createPortal runs |
| 19 | `REACT-DOM-003` | [ui/src/components/Tooltip.tsx:78](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/Tooltip.tsx#L78) | A condition decides whether react-dom#createPortal runs |
| 20 | `REACT-DOM-003` | [ui/src/components/settings/SettingsEditors.tsx:709](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/settings/SettingsEditors.tsx#L709) | A condition decides whether react-dom#createPortal runs |
| 21 | `REACT-DOM-003` | [ui/src/components/ui/FloatingPopover.tsx:83](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/components/ui/FloatingPopover.tsx#L83) | A condition decides whether react-dom#createPortal runs |
| 22 | `REACT-DOM-003` | [ui/src/pages/SettingsPage.tsx:898](https://github.com/Pelski/ytzero/blob/f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942/ui/src/pages/SettingsPage.tsx#L898) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 1,502 | 16 | 0 |
| `react-dom` | 19.3.1 | 0 | 2 | 6 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 5 | 0 | 1 |
| `astro` | 7.3.2 | 0 | 6 | 0 | 0 |
| `hono` | 5.0.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1,515** | **22** | **1** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`ASTRO-003`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L149-L163) | 0 | 1 | 0 | 0 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 1 | 0 | 0 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 2 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 2 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 2 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 11 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 19 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 42 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 29 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 5 | 1 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 399 | 8 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 139 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 847 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 6 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `hono`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 41 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/markdown-remark`, `@fontsource-variable/manrope`, `@formatjs/intl-getcanonicallocales`, `@formatjs/intl-locale`, `@formatjs/intl-pluralrules`, `@hono/bun`, `@react-native-tvos/config-tv`, `@resvg/resvg-js`, `@simplewebauthn/browser`, `@simplewebauthn/server`, `@types/bun`, `@types/canvas-confetti`, `@types/node`, `@types/react`, `@types/react-dom`, `@use-gesture/react`, `babel-plugin-react-compiler`, `bonjour-service`, `canvas-confetti`, `emoji-picker-react`, `expo`, `expo-build-properties`, `expo-glass-effect`, `expo-secure-store`, `expo-system-ui`, `expo-video`, `fast-xml-parser`, `hls.js`, `html2canvas`, `innertube.js`, `lucide-react`, `openid-client`, `re2js`, `react-native`, `react-native-qrcode-svg`, `react-native-svg`, `react-router-dom`, `sharp`, `typescript`, `vite-plugin-pwa`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Pelski/ytzero.git
cd ytzero
git checkout f788a39f70df32bd9033a3d3c6ca4a9c5e9e0942
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
