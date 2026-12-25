# ryantsai/KKTerm

The scan reported no problems. 22 of the 2,360 checks stayed open.

| | |
|---|---|
| Project | [ryantsai/KKTerm](https://github.com/ryantsai/KKTerm) |
| Commit | [`8a96528`](https://github.com/ryantsai/KKTerm/tree/8a9652832b55470044219ca5e2379ff4258bb5b5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,232 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,360 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 2,326 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 12 | The rule does not concern this place or the installed version |
| **Total** | **2,360** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ryantsai__KKTerm.csv](ryantsai__KKTerm.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 19 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `I18NEXT-001` | [.design-sync/preview-provider.tsx:11](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/.design-sync/preview-provider.tsx#L11) | A condition decides whether i18next#default.use runs |
| 2 | `REACT-001` | [tests/rdp-startup-fullscreen-components.test.ts:92](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/tests/rdp-startup-fullscreen-components.test.ts#L92) | Unresolved argument of react#createElement |
| 3 | `REACT-DOM-003` | [src/ai/AssistantMessageView.tsx:164](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/ai/AssistantMessageView.tsx#L164) | A condition decides whether react-dom#createPortal runs |
| 4 | `REACT-DOM-003` | [src/ai/AssistantPanel.tsx:2645](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/ai/AssistantPanel.tsx#L2645) | A condition decides whether react-dom#createPortal runs |
| 5 | `REACT-DOM-003` | [src/app/ui/ColorPalettePicker.tsx:142](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/app/ui/ColorPalettePicker.tsx#L142) | A condition decides whether react-dom#createPortal runs |
| 6 | `REACT-DOM-003` | [src/modules/dashboard/widgets/builtin/ai-coding-usage/AiCodingUsageWidget.tsx:572](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/dashboard/widgets/builtin/ai-coding-usage/AiCodingUsageWidget.tsx#L572) | A condition decides whether react-dom#createPortal runs |
| 7 | `REACT-DOM-003` | [src/modules/dashboard/widgets/builtin/app-launcher/AppLauncherWidget.tsx:1378](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/dashboard/widgets/builtin/app-launcher/AppLauncherWidget.tsx#L1378) | A condition decides whether react-dom#createPortal runs |
| 8 | `REACT-DOM-003` | [src/modules/itops/RackElevation.tsx:788](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/itops/RackElevation.tsx#L788) | A condition decides whether react-dom#createPortal runs |
| 9 | `REACT-DOM-003` | [src/modules/workspace/WorkspaceCanvas.tsx:536](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/WorkspaceCanvas.tsx#L536) | A condition decides whether react-dom#createPortal runs |
| 10 | `REACT-DOM-003` | [src/modules/workspace/WorkspaceCanvas.tsx:566](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/WorkspaceCanvas.tsx#L566) | A condition decides whether react-dom#createPortal runs |
| 11 | `REACT-DOM-003` | [src/modules/workspace/WorkspaceCanvas.tsx:577](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/WorkspaceCanvas.tsx#L577) | A condition decides whether react-dom#createPortal runs |
| 12 | `REACT-DOM-003` | [src/modules/workspace/WorkspaceCanvas.tsx:588](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/WorkspaceCanvas.tsx#L588) | A condition decides whether react-dom#createPortal runs |
| 13 | `REACT-DOM-003` | [src/modules/workspace/connections/file-viewer/FileViewerWorkspace.tsx:682](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/connections/file-viewer/FileViewerWorkspace.tsx#L682) | A condition decides whether react-dom#createPortal runs |
| 14 | `REACT-DOM-003` | [src/modules/workspace/connections/file-viewer/chrome/FileViewerChromeContext.tsx:54](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/connections/file-viewer/chrome/FileViewerChromeContext.tsx#L54) | A condition decides whether react-dom#createPortal runs |
| 15 | `REACT-DOM-003` | [src/modules/workspace/connections/file-viewer/chrome/FileViewerChromeContext.tsx:55](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/connections/file-viewer/chrome/FileViewerChromeContext.tsx#L55) | A condition decides whether react-dom#createPortal runs |
| 16 | `REACT-DOM-003` | [src/modules/workspace/connections/file-viewer/chrome/FileViewerChromeContext.tsx:56](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/connections/file-viewer/chrome/FileViewerChromeContext.tsx#L56) | A condition decides whether react-dom#createPortal runs |
| 17 | `REACT-DOM-003` | [src/modules/workspace/connections/file-viewer/chrome/FileViewerChromeContext.tsx:57](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/connections/file-viewer/chrome/FileViewerChromeContext.tsx#L57) | A condition decides whether react-dom#createPortal runs |
| 18 | `REACT-DOM-003` | [src/modules/workspace/connections/terminal/SshPortForwardingDialog.tsx:203](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/connections/terminal/SshPortForwardingDialog.tsx#L203) | Unresolved argument of react-dom#createPortal |
| 19 | `REACT-DOM-003` | [src/modules/workspace/connections/terminal/TerminalWorkspace.tsx:524](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/connections/terminal/TerminalWorkspace.tsx#L524) | A condition decides whether react-dom#createPortal runs |
| 20 | `REACT-DOM-003` | [src/modules/workspace/connections/terminal/TerminalWorkspace.tsx:1242](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/connections/terminal/TerminalWorkspace.tsx#L1242) | A condition decides whether react-dom#createPortal runs |
| 21 | `REACT-DOM-003` | [src/modules/workspace/connections/terminal/TerminalWorkspace.tsx:3534](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/src/modules/workspace/connections/terminal/TerminalWorkspace.tsx#L3534) | A condition decides whether react-dom#createPortal runs |
| 22 | `REACT-I18NEXT-001` | [.design-sync/preview-provider.tsx:20](https://github.com/ryantsai/KKTerm/blob/8a9652832b55470044219ca5e2379ff4258bb5b5/.design-sync/preview-provider.tsx#L20) | Cannot verify react-i18next#I18nextProvider i18n |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 18.3.1, 19.3.1 | 0 | 1,879 | 1 | 8 |
| `react-i18next` | 18.0.3 | 0 | 400 | 1 | 0 |
| `react-dom` | 18.3.1, 19.3.1 | 0 | 8 | 19 | 1 |
| `zustand` | 5.1.0 | 0 | 25 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1, 6.3.1 | 0 | 10 | 0 | 3 |
| `i18next` | 27.2.11 | 0 | 3 | 1 | 0 |
| `vite` | 8.2.2, 8.4.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **2,326** | **22** | **12** |

<details>
<summary>Results by rule (30 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 1 | 0 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 1 | 0 | 0 |
| [`I18NEXT-006`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/package.json#L59-L61) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 24 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 7 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 51 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 615 | 0 | 2 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 242 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 931 | 0 | 5 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 1 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 7 | 19 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 1 | 0 |
| [`REACT-I18NEXT-002`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/package.json#L169-L171) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 5 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 394 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 12 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 12 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 98 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-markdown`, `@codemirror/language`, `@codemirror/search`, `@codemirror/state`, `@codemirror/theme-one-dark`, `@codemirror/view`, `@crabnebula/tauri-plugin-drag`, `@eslint/js`, `@excalidraw/excalidraw`, `@radix-ui/react-tabs`, `@react-three/fiber`, `@tailwindcss/vite`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-fs`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-updater`, `@tiptap/core`, `@tiptap/extension-code-block`, `@tiptap/extension-highlight`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-list`, `@tiptap/extension-table`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/suggestion`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@types/turndown`, `@xterm/addon-fit`, `@xterm/addon-image`, `@xterm/addon-search`, `@xterm/addon-unicode11`, `@xterm/addon-web-links`, `@xterm/addon-webgl`, `@xterm/xterm`, `@xyflow/react`, `@xzdarcy/react-timeline-editor`, `@xzdarcy/timeline-engine`, `animejs`, `ansi-to-html`, `chart.js`, `chroma-js`, `codemirror`, `cron-parser`, `cronstrue`, `dayjs`, `diff-match-patch`, `dompurify`, `esbuild`, `eslint`, `eslint-plugin-react-hooks`, `fflate`, `fuse.js`, `globals`, `gridjs`, `js-yaml`, `jsbarcode`, `jwt-decode`, `konva`, `leaflet`, `lucide-react`, `marked`, `mathjs`, `matter-js`, `mermaid`, `motion`, `papaparse`, `pica`, `pixi.js`, `prismjs`, `qrcode`, `react-colorful`, `react-grid-layout`, `react-linear-gradient-picker`, `react-resizable`, `reicon-react`, `roughjs`, `simple-statistics`, `thinking-orbs`, `three`, `tiddlywiki`, `tsx`, `turndown`, `typescript`, `typescript-eslint`, `uplot`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ryantsai/KKTerm.git
cd KKTerm
git checkout 8a9652832b55470044219ca5e2379ff4258bb5b5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
