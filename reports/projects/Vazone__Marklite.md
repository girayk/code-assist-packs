# Vazone/Marklite

The scan reported no problems. 89 of the 239 checks stayed open.

| | |
|---|---|
| Project | [Vazone/Marklite](https://github.com/Vazone/Marklite), "A lightweight cross-platform Markdown editor built with Tauri, Rust, Svelte and CodeMirror." |
| Commit | [`3bb7743`](https://github.com/Vazone/Marklite/tree/3bb77435b04c6063a28b49be0ba4ca663daf3ba1) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 272 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 239 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 16 | The code follows the rule |
| Open | 89 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 134 | The rule does not concern this place or the installed version |
| **Total** | **239** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Vazone__Marklite.csv](Vazone__Marklite.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 69 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| **Total** | **89** | |

<details>
<summary>All 89 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `SVELTE-006` | [src/app/App.lazy.test.ts:81](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/app/App.lazy.test.ts#L81) | Cannot verify svelte#mount target, anchor, renderer |
| 2 | `SVELTE-006` | [src/app/appShellLayout.test.ts:48](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/app/appShellLayout.test.ts#L48) | Cannot verify svelte#mount target, anchor, renderer |
| 3 | `SVELTE-006` | [src/app/appShellLayout.test.ts:66](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/app/appShellLayout.test.ts#L66) | Cannot verify svelte#mount target, anchor, renderer |
| 4 | `SVELTE-006` | [src/components/dialogs/AboutDialog.test.ts:17](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/AboutDialog.test.ts#L17) | Cannot verify svelte#mount target, anchor, renderer |
| 5 | `SVELTE-006` | [src/components/dialogs/DiagramRuntimeControl.test.ts:35](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/DiagramRuntimeControl.test.ts#L35) | Cannot verify svelte#mount target, anchor, renderer |
| 6 | `SVELTE-006` | [src/components/dialogs/ExitConfirmationDialog.test.ts:32](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ExitConfirmationDialog.test.ts#L32) | Cannot verify svelte#mount target, anchor, renderer |
| 7 | `SVELTE-006` | [src/components/dialogs/ExportDialog.test.ts:12](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ExportDialog.test.ts#L12) | Cannot verify svelte#mount target, anchor, renderer |
| 8 | `SVELTE-006` | [src/components/dialogs/ExportProgress.test.ts:7](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ExportProgress.test.ts#L7) | Cannot verify svelte#mount target, anchor, renderer |
| 9 | `SVELTE-006` | [src/components/dialogs/ExportWarningsDialog.test.ts:29](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ExportWarningsDialog.test.ts#L29) | Cannot verify svelte#mount target, anchor, renderer |
| 10 | `SVELTE-006` | [src/components/dialogs/ExternalChangeDialog.test.ts:18](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ExternalChangeDialog.test.ts#L18) | Cannot verify svelte#mount target, anchor, renderer |
| 11 | `SVELTE-006` | [src/components/dialogs/MarkdownGuideDialog.test.ts:11](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/MarkdownGuideDialog.test.ts#L11) | Cannot verify svelte#mount target, anchor, renderer |
| 12 | `SVELTE-006` | [src/components/dialogs/ModalShell.test.ts:12](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ModalShell.test.ts#L12) | Cannot verify svelte#mount target, anchor, renderer |
| 13 | `SVELTE-006` | [src/components/dialogs/SettingsDialog.test.ts:24](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/SettingsDialog.test.ts#L24) | Cannot verify svelte#mount target, anchor, renderer |
| 14 | `SVELTE-006` | [src/components/dialogs/SettingsDialog.test.ts:46](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/SettingsDialog.test.ts#L46) | Cannot verify svelte#mount target, anchor, renderer |
| 15 | `SVELTE-006` | [src/components/dialogs/SettingsDialog.test.ts:66](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/SettingsDialog.test.ts#L66) | Cannot verify svelte#mount target, anchor, renderer |
| 16 | `SVELTE-006` | [src/components/dialogs/SettingsDialog.test.ts:100](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/SettingsDialog.test.ts#L100) | Cannot verify svelte#mount target, anchor, renderer |
| 17 | `SVELTE-006` | [src/components/editor/MarkdownDiagnostics.test.ts:13](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/MarkdownDiagnostics.test.ts#L13) | Cannot verify svelte#mount target, anchor, renderer |
| 18 | `SVELTE-006` | [src/components/editor/MarkdownDiagnostics.test.ts:32](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/MarkdownDiagnostics.test.ts#L32) | Cannot verify svelte#mount target, anchor, renderer |
| 19 | `SVELTE-006` | [src/components/editor/MindMapPane.test.ts:68](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/MindMapPane.test.ts#L68) | Cannot verify svelte#mount target, anchor, renderer |
| 20 | `SVELTE-006` | [src/components/editor/MindMapPane.test.ts:98](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/MindMapPane.test.ts#L98) | Cannot verify svelte#mount target, anchor, renderer |
| 21 | `SVELTE-006` | [src/components/editor/MindMapPane.test.ts:129](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/MindMapPane.test.ts#L129) | Cannot verify svelte#mount target, anchor, renderer |
| 22 | `SVELTE-006` | [src/components/editor/MindMapPane.test.ts:146](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/MindMapPane.test.ts#L146) | Cannot verify svelte#mount target, anchor, renderer |
| 23 | `SVELTE-006` | [src/components/editor/MindMapPane.test.ts:187](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/MindMapPane.test.ts#L187) | Cannot verify svelte#mount target, anchor, renderer |
| 24 | `SVELTE-006` | [src/components/editor/MindMapPane.test.ts:229](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/MindMapPane.test.ts#L229) | Cannot verify svelte#mount target, anchor, renderer |
| 25 | `SVELTE-006` | [src/components/editor/MindMapPane.test.ts:258](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/MindMapPane.test.ts#L258) | Cannot verify svelte#mount target, anchor, renderer |
| 26 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:92](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L92) | Cannot verify svelte#mount target, anchor, renderer |
| 27 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:158](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L158) | Cannot verify svelte#mount target, anchor, renderer |
| 28 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:240](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L240) | Cannot verify svelte#mount target, anchor, renderer |
| 29 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:312](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L312) | Cannot verify svelte#mount target, anchor, renderer |
| 30 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:376](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L376) | Cannot verify svelte#mount target, anchor, renderer |
| 31 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:399](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L399) | Cannot verify svelte#mount target, anchor, renderer |
| 32 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:632](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L632) | Cannot verify svelte#mount target, anchor, renderer |
| 33 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:649](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L649) | Cannot verify svelte#mount target, anchor, renderer |
| 34 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:666](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L666) | Cannot verify svelte#mount target, anchor, renderer |
| 35 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:799](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L799) | Cannot verify svelte#mount target, anchor, renderer |
| 36 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:831](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L831) | Cannot verify svelte#mount target, anchor, renderer |
| 37 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:876](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L876) | Cannot verify svelte#mount target, anchor, renderer |
| 38 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:926](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L926) | Cannot verify svelte#mount target, anchor, renderer |
| 39 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:969](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L969) | Cannot verify svelte#mount target, anchor, renderer |
| 40 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:1005](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L1005) | Cannot verify svelte#mount target, anchor, renderer |
| 41 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:1109](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L1109) | Cannot verify svelte#mount target, anchor, renderer |
| 42 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:1154](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L1154) | Cannot verify svelte#mount target, anchor, renderer |
| 43 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:1216](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L1216) | Cannot verify svelte#mount target, anchor, renderer |
| 44 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:1249](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L1249) | Cannot verify svelte#mount target, anchor, renderer |
| 45 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:1280](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L1280) | Cannot verify svelte#mount target, anchor, renderer |
| 46 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:1305](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L1305) | Cannot verify svelte#mount target, anchor, renderer |
| 47 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:1334](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L1334) | Cannot verify svelte#mount target, anchor, renderer |
| 48 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:1358](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L1358) | Cannot verify svelte#mount target, anchor, renderer |
| 49 | `SVELTE-006` | [src/components/editor/PreviewPane.test.ts:1380](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L1380) | Cannot verify svelte#mount target, anchor, renderer |
| 50 | `SVELTE-006` | [src/components/layout/CommandPalette.test.ts:13](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/CommandPalette.test.ts#L13) | Cannot verify svelte#mount target, anchor, renderer |
| 51 | `SVELTE-006` | [src/components/layout/DocumentTabBar.test.ts:66](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/DocumentTabBar.test.ts#L66) | Cannot verify svelte#mount target, anchor, renderer |
| 52 | `SVELTE-006` | [src/components/layout/Sidebar.test.ts:64](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/Sidebar.test.ts#L64) | Cannot verify svelte#mount target, anchor, renderer |
| 53 | `SVELTE-006` | [src/components/layout/Sidebar.test.ts:125](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/Sidebar.test.ts#L125) | Cannot verify svelte#mount target, anchor, renderer |
| 54 | `SVELTE-006` | [src/components/layout/Sidebar.test.ts:156](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/Sidebar.test.ts#L156) | Cannot verify svelte#mount target, anchor, renderer |
| 55 | `SVELTE-006` | [src/components/layout/Sidebar.test.ts:273](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/Sidebar.test.ts#L273) | Cannot verify svelte#mount target, anchor, renderer |
| 56 | `SVELTE-006` | [src/components/layout/Sidebar.test.ts:296](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/Sidebar.test.ts#L296) | Cannot verify svelte#mount target, anchor, renderer |
| 57 | `SVELTE-006` | [src/components/layout/Sidebar.test.ts:337](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/Sidebar.test.ts#L337) | Cannot verify svelte#mount target, anchor, renderer |
| 58 | `SVELTE-006` | [src/components/layout/Sidebar.test.ts:362](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/Sidebar.test.ts#L362) | Cannot verify svelte#mount target, anchor, renderer |
| 59 | `SVELTE-006` | [src/components/layout/Sidebar.test.ts:412](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/Sidebar.test.ts#L412) | Cannot verify svelte#mount target, anchor, renderer |
| 60 | `SVELTE-006` | [src/components/layout/SidebarResizeSeparator.test.ts:35](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/SidebarResizeSeparator.test.ts#L35) | Cannot verify svelte#mount target, anchor, renderer |
| 61 | `SVELTE-006` | [src/components/layout/SplitPaneSeparator.test.ts:36](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/SplitPaneSeparator.test.ts#L36) | Cannot verify svelte#mount target, anchor, renderer |
| 62 | `SVELTE-006` | [src/components/layout/TitleBar.test.ts:15](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/TitleBar.test.ts#L15) | Cannot verify svelte#mount target, anchor, renderer |
| 63 | `SVELTE-006` | [src/components/layout/TitleBar.test.ts:79](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/TitleBar.test.ts#L79) | Cannot verify svelte#mount target, anchor, renderer |
| 64 | `SVELTE-006` | [src/features/workspace/WorkspacePanel.test.ts:20](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/features/workspace/WorkspacePanel.test.ts#L20) | Cannot verify svelte#mount target, anchor, renderer |
| 65 | `SVELTE-006` | [src/features/workspace/WorkspacePanel.test.ts:37](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/features/workspace/WorkspacePanel.test.ts#L37) | Cannot verify svelte#mount target, anchor, renderer |
| 66 | `SVELTE-006` | [src/features/workspace/WorkspacePanel.test.ts:60](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/features/workspace/WorkspacePanel.test.ts#L60) | Cannot verify svelte#mount target, anchor, renderer |
| 67 | `SVELTE-006` | [src/features/workspace/WorkspaceTree.test.ts:18](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/features/workspace/WorkspaceTree.test.ts#L18) | Cannot verify svelte#mount target, anchor, renderer |
| 68 | `SVELTE-006` | [src/features/workspace/WorkspaceTree.test.ts:52](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/features/workspace/WorkspaceTree.test.ts#L52) | Cannot verify svelte#mount target, anchor, renderer |
| 69 | `SVELTE-006` | [src/main.ts:60](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/main.ts#L60) | Cannot verify svelte#mount target, anchor, renderer |
| 70 | `SVELTE-008` | [src/app/App.lazy.test.ts:73](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/app/App.lazy.test.ts#L73) | A condition decides whether svelte#unmount runs |
| 71 | `SVELTE-008` | [src/app/appShellLayout.test.ts:26](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/app/appShellLayout.test.ts#L26) | A condition decides whether svelte#unmount runs |
| 72 | `SVELTE-008` | [src/components/dialogs/AboutDialog.test.ts:23](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/AboutDialog.test.ts#L23) | A condition decides whether svelte#unmount runs |
| 73 | `SVELTE-008` | [src/components/dialogs/DiagramRuntimeControl.test.ts:20](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/DiagramRuntimeControl.test.ts#L20) | A condition decides whether svelte#unmount runs |
| 74 | `SVELTE-008` | [src/components/dialogs/ExitConfirmationDialog.test.ts:54](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ExitConfirmationDialog.test.ts#L54) | A condition decides whether svelte#unmount runs |
| 75 | `SVELTE-008` | [src/components/dialogs/ExportDialog.test.ts:33](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ExportDialog.test.ts#L33) | A condition decides whether svelte#unmount runs |
| 76 | `SVELTE-008` | [src/components/dialogs/ExportWarningsDialog.test.ts:15](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ExportWarningsDialog.test.ts#L15) | A condition decides whether svelte#unmount runs |
| 77 | `SVELTE-008` | [src/components/dialogs/ExternalChangeDialog.test.ts:9](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ExternalChangeDialog.test.ts#L9) | A condition decides whether svelte#unmount runs |
| 78 | `SVELTE-008` | [src/components/dialogs/MarkdownGuideDialog.test.ts:19](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/MarkdownGuideDialog.test.ts#L19) | A condition decides whether svelte#unmount runs |
| 79 | `SVELTE-008` | [src/components/dialogs/ModalShell.test.ts:21](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/ModalShell.test.ts#L21) | A condition decides whether svelte#unmount runs |
| 80 | `SVELTE-008` | [src/components/dialogs/SettingsDialog.test.ts:12](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/dialogs/SettingsDialog.test.ts#L12) | A condition decides whether svelte#unmount runs |
| 81 | `SVELTE-008` | [src/components/editor/MindMapPane.test.ts:58](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/MindMapPane.test.ts#L58) | A condition decides whether svelte#unmount runs |
| 82 | `SVELTE-008` | [src/components/editor/PreviewPane.test.ts:538](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/editor/PreviewPane.test.ts#L538) | A condition decides whether svelte#unmount runs |
| 83 | `SVELTE-008` | [src/components/layout/CommandPalette.test.ts:22](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/CommandPalette.test.ts#L22) | A condition decides whether svelte#unmount runs |
| 84 | `SVELTE-008` | [src/components/layout/DocumentTabBar.test.ts:85](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/DocumentTabBar.test.ts#L85) | A condition decides whether svelte#unmount runs |
| 85 | `SVELTE-008` | [src/components/layout/Sidebar.test.ts:144](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/Sidebar.test.ts#L144) | A condition decides whether svelte#unmount runs |
| 86 | `SVELTE-008` | [src/components/layout/SidebarResizeSeparator.test.ts:69](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/SidebarResizeSeparator.test.ts#L69) | A condition decides whether svelte#unmount runs |
| 87 | `SVELTE-008` | [src/components/layout/SplitPaneSeparator.test.ts:71](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/SplitPaneSeparator.test.ts#L71) | A condition decides whether svelte#unmount runs |
| 88 | `SVELTE-008` | [src/components/layout/TitleBar.test.ts:38](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/components/layout/TitleBar.test.ts#L38) | A condition decides whether svelte#unmount runs |
| 89 | `SVELTE-008` | [src/main.ts:108](https://github.com/Vazone/Marklite/blob/3bb77435b04c6063a28b49be0ba4ca663daf3ba1/src/main.ts#L108) | A condition decides whether svelte#unmount runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.11 | 0 | 0 | 0 | 134 |
| `svelte` | 5.56.8 | 0 | 15 | 89 | 0 |
| `vite` | 8.2.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **16** | **89** | **134** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SVELTE-001`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`SVELTE-006`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L201-L202) | 0 | 0 | 69 | 0 |
| [`SVELTE-008`](https://github.com/sveltejs/svelte/blob/9aa1a82c3c3264611b8fa366ebd593a0d113cb93/packages/svelte/src/internal/client/render.js#L294-L307) | 0 | 14 | 20 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 44 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 50 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 4 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 13 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 22 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.11 (rules cover 5.x).
- **No rule pack.** 33 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-css`, `@codemirror/lang-html`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/lang-python`, `@codemirror/lang-rust`, `@codemirror/lang-sql`, `@codemirror/lang-yaml`, `@codemirror/language`, `@codemirror/legacy-modes`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@lezer/common`, `@lezer/highlight`, `@lezer/markdown`, `@sveltejs/vite-plugin-svelte`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-updater`, `@tsconfig/svelte`, `@types/node`, `esbuild`, `jsdom`, `lucide-svelte`, `mermaid`, `svelte-check`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Vazone/Marklite.git
cd Marklite
git checkout 3bb77435b04c6063a28b49be0ba4ca663daf3ba1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
