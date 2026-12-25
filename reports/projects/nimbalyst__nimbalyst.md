# nimbalyst/nimbalyst

The scan reported no problems. 78 of the 14,940 checks stayed open.

| | |
|---|---|
| Project | [nimbalyst/nimbalyst](https://github.com/nimbalyst/nimbalyst), "Monorepo for Nimbalyst - A rich text editor built with Meta's Lexical framework" |
| Commit | [`767640d`](https://github.com/nimbalyst/nimbalyst/tree/767640da6213cf81067be684e15a2de6e45fc7f3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 7,881 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 14,940 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 8,984 | The code follows the rule |
| Open | 78 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5,878 | The rule does not concern this place or the installed version |
| **Total** | **14,940** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nimbalyst__nimbalyst.csv.gz](nimbalyst__nimbalyst.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 63 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| **Total** | **78** | |

<details>
<summary>All 78 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [packages/electron/e2e/\_fixtures/transcript-tools/index.js:10](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/e2e/_fixtures/transcript-tools/index.js#L10) | A condition decides whether react#createElement runs |
| 2 | `REACT-001` | [packages/electron/e2e/\_fixtures/transcript-tools/index.js:21](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/e2e/_fixtures/transcript-tools/index.js#L21) | A condition decides whether react#createElement runs |
| 3 | `REACT-001` | [packages/electron/e2e/\_fixtures/transcript-tools/index.js:26](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/e2e/_fixtures/transcript-tools/index.js#L26) | A condition decides whether react#createElement runs |
| 4 | `REACT-001` | [packages/electron/src/renderer/devtools/\_\_tests\_\_/renderProfiler.test.tsx:35](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/devtools/__tests__/renderProfiler.test.tsx#L35) | Unresolved argument of react#default.createElement |
| 5 | `REACT-001` | [packages/electron/src/renderer/store/atoms/sessionMention.ts:92](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/store/atoms/sessionMention.ts#L92) | A condition decides whether react#default.createElement runs |
| 6 | `REACT-001` | [packages/electron/src/renderer/store/atoms/sessionMention.ts:145](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/store/atoms/sessionMention.ts#L145) | A condition decides whether react#default.createElement runs |
| 7 | `REACT-002` | [packages/runtime/src/ui/AgentTranscript/components/MarkdownRenderer.tsx:869](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/ui/AgentTranscript/components/MarkdownRenderer.tsx#L869) | A condition decides whether react#default.cloneElement runs |
| 8 | `REACT-005` | [packages/collab-client/src/docs-ui/CollabTypeTreeRows.tsx:83](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/docs-ui/CollabTypeTreeRows.tsx#L83) | Unresolved argument of react#default.useContext |
| 9 | `REACT-005` | [packages/collab-client/src/docs-ui/CollabTypeTreeRows.tsx:142](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/docs-ui/CollabTypeTreeRows.tsx#L142) | Unresolved argument of react#default.useContext |
| 10 | `REACT-005` | [packages/collab-client/src/docs-ui/useCollabPagesState.ts:32](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/docs-ui/useCollabPagesState.ts#L32) | Unresolved argument of react#useContext |
| 11 | `REACT-005` | [packages/collab-client/src/trackers-ui/TrackersUIProvider.tsx:128](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/TrackersUIProvider.tsx#L128) | Unresolved argument of react#useContext |
| 12 | `REACT-005` | [packages/collab-client/src/trackers-ui/TrackersUIProvider.tsx:132](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/TrackersUIProvider.tsx#L132) | Unresolved argument of react#useContext |
| 13 | `REACT-005` | [packages/collab-client/src/trackers-ui/TrackersUIProvider.tsx:136](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/TrackersUIProvider.tsx#L136) | Unresolved argument of react#useContext |
| 14 | `REACT-005` | [packages/collab-client/src/trackers-ui/TrackersUIProvider.tsx:142](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/TrackersUIProvider.tsx#L142) | Unresolved argument of react#useContext |
| 15 | `REACT-005` | [packages/electron/src/renderer/components/TeamMode/Inbox/inboxProvider.ts:291](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/TeamMode/Inbox/inboxProvider.ts#L291) | Unresolved argument of react#useContext |
| 16 | `REACT-005` | [packages/runtime/src/plugins/TrackerLinkPlugin/TrackerReferenceChip.tsx:205](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/plugins/TrackerLinkPlugin/TrackerReferenceChip.tsx#L205) | Unresolved argument of react#useContext |
| 17 | `REACT-005` | [packages/runtime/src/plugins/TrackerLinkPlugin/TrackerReferenceNodeRenderer.ts:55](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/plugins/TrackerLinkPlugin/TrackerReferenceNodeRenderer.ts#L55) | Unresolved argument of react#useContext |
| 18 | `REACT-005` | [packages/runtime/src/plugins/TrackerLinkPlugin/TrackerReferenceNodeRenderer.ts:71](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/plugins/TrackerLinkPlugin/TrackerReferenceNodeRenderer.ts#L71) | Unresolved argument of react#useContext |
| 19 | `REACT-005` | [packages/runtime/src/ui/AgentTranscript/contributions/ExtensionToolWidgetAdapter.tsx:18](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/ui/AgentTranscript/contributions/ExtensionToolWidgetAdapter.tsx#L18) | Unresolved argument of react#useContext |
| 20 | `REACT-013` | [packages/collab-client/src/trackers-ui/page/TypePageViews.tsx:22](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/page/TypePageViews.tsx#L22) | Unresolved argument of react#useSyncExternalStore |
| 21 | `REACT-013` | [packages/collab-client/src/trackers-ui/references/TrackerReferenceResolverContext.tsx:39](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/references/TrackerReferenceResolverContext.tsx#L39) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-013` | [packages/collab-client/src/trackers-ui/references/TrackerReferenceResolverContext.tsx:47](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/references/TrackerReferenceResolverContext.tsx#L47) | Unresolved argument of react#useSyncExternalStore |
| 23 | `REACT-013` | [packages/collab-client/src/trackers-ui/references/TrackerReferenceResolverContext.tsx:55](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/references/TrackerReferenceResolverContext.tsx#L55) | Unresolved argument of react#useSyncExternalStore |
| 24 | `REACT-013` | [packages/collab-client/src/trackers-ui/useTrackerData.ts:69](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/useTrackerData.ts#L69) | Unresolved argument of react#useSyncExternalStore |
| 25 | `REACT-013` | [packages/electron/src/renderer/components/CommonFileActions.tsx:63](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/CommonFileActions.tsx#L63) | Unresolved argument of react#useSyncExternalStore |
| 26 | `REACT-013` | [packages/electron/src/renderer/components/McpApps/McpAppCard.tsx:78](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/McpApps/McpAppCard.tsx#L78) | Unresolved argument of react#useSyncExternalStore |
| 27 | `REACT-013` | [packages/electron/src/renderer/components/McpApps/McpAppCard.tsx:81](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/McpApps/McpAppCard.tsx#L81) | Unresolved argument of react#useSyncExternalStore |
| 28 | `REACT-013` | [packages/electron/src/renderer/components/McpApps/McpAppTab.tsx:17](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/McpApps/McpAppTab.tsx#L17) | Unresolved argument of react#useSyncExternalStore |
| 29 | `REACT-013` | [packages/electron/src/renderer/components/McpApps/McpAppTab.tsx:18](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/McpApps/McpAppTab.tsx#L18) | Unresolved argument of react#useSyncExternalStore |
| 30 | `REACT-013` | [packages/electron/src/renderer/components/TeamMode/Inbox/InboxSection.tsx:104](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/TeamMode/Inbox/InboxSection.tsx#L104) | Unresolved argument of react#useSyncExternalStore |
| 31 | `REACT-013` | [packages/electron/src/renderer/components/WorkspaceSidebar.tsx:115](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/WorkspaceSidebar.tsx#L115) | Unresolved argument of react#useSyncExternalStore |
| 32 | `REACT-013` | [packages/electron/src/renderer/contexts/TabsContext.tsx:935](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/contexts/TabsContext.tsx#L935) | Unresolved argument of react#useSyncExternalStore |
| 33 | `REACT-013` | [packages/electron/src/renderer/contexts/TabsContext.tsx:945](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/contexts/TabsContext.tsx#L945) | Unresolved argument of react#useSyncExternalStore |
| 34 | `REACT-013` | [packages/electron/src/renderer/contexts/TabsContext.tsx:1055](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/contexts/TabsContext.tsx#L1055) | Unresolved argument of react#useSyncExternalStore |
| 35 | `REACT-013` | [packages/electron/src/renderer/contexts/TabsContext.tsx:1077](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/contexts/TabsContext.tsx#L1077) | Unresolved argument of react#useSyncExternalStore |
| 36 | `REACT-013` | [packages/electron/src/renderer/contexts/TabsContext.tsx:1078](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/contexts/TabsContext.tsx#L1078) | Unresolved argument of react#useSyncExternalStore |
| 37 | `REACT-013` | [packages/extensions/mockuplm/src/components/comments/MockupCommentOverlay.tsx:62](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/extensions/mockuplm/src/components/comments/MockupCommentOverlay.tsx#L62) | Unresolved argument of react#useSyncExternalStore |
| 38 | `REACT-013` | [packages/extensions/mockuplm/src/components/comments/MockupCommentOverlay.tsx:63](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/extensions/mockuplm/src/components/comments/MockupCommentOverlay.tsx#L63) | Unresolved argument of react#useSyncExternalStore |
| 39 | `REACT-013` | [packages/extensions/mockuplm/src/components/comments/useMockupPinLayout.ts:73](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/extensions/mockuplm/src/components/comments/useMockupPinLayout.ts#L73) | Unresolved argument of react#useSyncExternalStore |
| 40 | `REACT-013` | [packages/runtime/src/canvas/CanvasEditor.tsx:207](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/canvas/CanvasEditor.tsx#L207) | Unresolved argument of react#useSyncExternalStore |
| 41 | `REACT-013` | [packages/runtime/src/canvas/useCanvasComments.ts:199](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/canvas/useCanvasComments.ts#L199) | Unresolved argument of react#useSyncExternalStore |
| 42 | `REACT-013` | [packages/runtime/src/editor/commenting/ui/useCollaborativeComments.ts:51](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/editor/commenting/ui/useCollaborativeComments.ts#L51) | Unresolved argument of react#useSyncExternalStore |
| 43 | `REACT-013` | [packages/runtime/src/editor/plugins/CitationPlugin/citationIndex.ts:104](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/editor/plugins/CitationPlugin/citationIndex.ts#L104) | Unresolved argument of react#useSyncExternalStore |
| 44 | `REACT-013` | [packages/runtime/src/editor/plugins/RunSheetPlugin/runSheetLive.ts:39](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/editor/plugins/RunSheetPlugin/runSheetLive.ts#L39) | Unresolved argument of react#useSyncExternalStore |
| 45 | `REACT-014` | [packages/collab-client/src/trackers-ui/TrackerListView.tsx:135](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/TrackerListView.tsx#L135) | Unresolved argument of react#useSyncExternalStore |
| 46 | `REACT-014` | [packages/collab-client/src/trackers-ui/page/TypePageViews.tsx:22](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/page/TypePageViews.tsx#L22) | Unresolved argument of react#useSyncExternalStore |
| 47 | `REACT-014` | [packages/collab-client/src/trackers-ui/useTrackerData.ts:69](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/collab-client/src/trackers-ui/useTrackerData.ts#L69) | Unresolved argument of react#useSyncExternalStore |
| 48 | `REACT-014` | [packages/electron/src/renderer/components/CommonFileActions.tsx:63](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/CommonFileActions.tsx#L63) | Unresolved argument of react#useSyncExternalStore |
| 49 | `REACT-014` | [packages/electron/src/renderer/components/McpApps/McpAppCard.tsx:78](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/McpApps/McpAppCard.tsx#L78) | Unresolved argument of react#useSyncExternalStore |
| 50 | `REACT-014` | [packages/electron/src/renderer/components/McpApps/McpAppCard.tsx:81](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/McpApps/McpAppCard.tsx#L81) | Unresolved argument of react#useSyncExternalStore |
| 51 | `REACT-014` | [packages/electron/src/renderer/components/McpApps/McpAppTab.tsx:17](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/McpApps/McpAppTab.tsx#L17) | Unresolved argument of react#useSyncExternalStore |
| 52 | `REACT-014` | [packages/electron/src/renderer/components/McpApps/McpAppTab.tsx:18](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/McpApps/McpAppTab.tsx#L18) | Unresolved argument of react#useSyncExternalStore |
| 53 | `REACT-014` | [packages/electron/src/renderer/components/TeamMode/Inbox/InboxSection.tsx:104](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/TeamMode/Inbox/InboxSection.tsx#L104) | Unresolved argument of react#useSyncExternalStore |
| 54 | `REACT-014` | [packages/electron/src/renderer/components/WorkspaceSidebar.tsx:115](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/components/WorkspaceSidebar.tsx#L115) | Unresolved argument of react#useSyncExternalStore |
| 55 | `REACT-014` | [packages/electron/src/renderer/contexts/TabsContext.tsx:935](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/contexts/TabsContext.tsx#L935) | Unresolved argument of react#useSyncExternalStore |
| 56 | `REACT-014` | [packages/electron/src/renderer/contexts/TabsContext.tsx:945](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/contexts/TabsContext.tsx#L945) | Unresolved argument of react#useSyncExternalStore |
| 57 | `REACT-014` | [packages/electron/src/renderer/contexts/TabsContext.tsx:1055](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/contexts/TabsContext.tsx#L1055) | Unresolved argument of react#useSyncExternalStore |
| 58 | `REACT-014` | [packages/extensions/mockuplm/src/components/comments/MockupCommentOverlay.tsx:62](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/extensions/mockuplm/src/components/comments/MockupCommentOverlay.tsx#L62) | Unresolved argument of react#useSyncExternalStore |
| 59 | `REACT-014` | [packages/extensions/mockuplm/src/components/comments/MockupCommentOverlay.tsx:63](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/extensions/mockuplm/src/components/comments/MockupCommentOverlay.tsx#L63) | Unresolved argument of react#useSyncExternalStore |
| 60 | `REACT-014` | [packages/extensions/mockuplm/src/components/comments/useMockupPinLayout.ts:73](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/extensions/mockuplm/src/components/comments/useMockupPinLayout.ts#L73) | Unresolved argument of react#useSyncExternalStore |
| 61 | `REACT-014` | [packages/runtime/src/canvas/CanvasEditor.tsx:207](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/canvas/CanvasEditor.tsx#L207) | Unresolved argument of react#useSyncExternalStore |
| 62 | `REACT-014` | [packages/runtime/src/canvas/useCanvasComments.ts:199](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/canvas/useCanvasComments.ts#L199) | Unresolved argument of react#useSyncExternalStore |
| 63 | `REACT-014` | [packages/runtime/src/editor/commenting/ui/useCollaborativeComments.ts:51](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/editor/commenting/ui/useCollaborativeComments.ts#L51) | Unresolved argument of react#useSyncExternalStore |
| 64 | `REACT-014` | [packages/runtime/src/editor/plugins/RunSheetPlugin/runSheetLive.ts:39](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/editor/plugins/RunSheetPlugin/runSheetLive.ts#L39) | Unresolved argument of react#useSyncExternalStore |
| 65 | `REACT-016` | [packages/electron/src/renderer/App.tsx:619](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/App.tsx#L619) | A condition decides whether react#default.useEffect runs |
| 66 | `REACT-016` | [packages/electron/src/renderer/App.tsx:628](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/App.tsx#L628) | A condition decides whether react#default.useEffect runs |
| 67 | `REACT-016` | [packages/electron/src/renderer/App.tsx:638](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/App.tsx#L638) | A condition decides whether react#default.useEffect runs |
| 68 | `REACT-016` | [packages/electron/src/renderer/App.tsx:647](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/App.tsx#L647) | A condition decides whether react#default.useEffect runs |
| 69 | `REACT-016` | [packages/extensions/csv-spreadsheet/src/components/FormulaBar.tsx:89](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/extensions/csv-spreadsheet/src/components/FormulaBar.tsx#L89) | Unresolved argument of react#useEffect |
| 70 | `REACT-016` | [packages/runtime/src/editor/plugins/DraggableBlockPlugin/index.tsx:99](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/editor/plugins/DraggableBlockPlugin/index.tsx#L99) | Unresolved argument of react#useEffect |
| 71 | `REACT-017` | [packages/runtime/src/editor/plugins/TablePlugin/TablePlugin.tsx:66](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/editor/plugins/TablePlugin/TablePlugin.tsx#L66) | Unresolved argument of react#useMemo |
| 72 | `REACT-018` | [packages/electron/src/renderer/App.tsx:619](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/App.tsx#L619) | A condition decides whether react#default.useEffect runs |
| 73 | `REACT-018` | [packages/electron/src/renderer/App.tsx:628](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/App.tsx#L628) | A condition decides whether react#default.useEffect runs |
| 74 | `REACT-018` | [packages/electron/src/renderer/App.tsx:638](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/App.tsx#L638) | A condition decides whether react#default.useEffect runs |
| 75 | `REACT-018` | [packages/electron/src/renderer/App.tsx:647](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/electron/src/renderer/App.tsx#L647) | A condition decides whether react#default.useEffect runs |
| 76 | `REACT-018` | [packages/extension-sdk/src/useEditorLifecycle.ts:485](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/extension-sdk/src/useEditorLifecycle.ts#L485) | A condition decides whether react#useCallback runs |
| 77 | `REACT-018` | [packages/runtime/src/editor/plugins/TablePlugin/TablePlugin.tsx:66](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/editor/plugins/TablePlugin/TablePlugin.tsx#L66) | Unresolved argument of react#useMemo |
| 78 | `REACT-020` | [packages/runtime/src/ui/AgentTranscript/components/MarkdownRenderer.tsx:864](https://github.com/nimbalyst/nimbalyst/blob/767640da6213cf81067be684e15a2de6e45fc7f3/packages/runtime/src/ui/AgentTranscript/components/MarkdownRenderer.tsx#L864) | Unresolved argument of react#default.Children.map |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.7 | 0 | 8,906 | 78 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 5,660 |
| `@vitejs/plugin-react` | 4.7.0, 5.2.0 | 0 | 0 | 0 | 192 |
| `zod` | 4.6.7 | 0 | 65 | 0 | 0 |
| `openai` | 4.104.0, 6.44.0 | 0 | 0 | 0 | 15 |
| `@anthropic-ai/sdk` | 0.115.0 | 0 | 0 | 0 | 10 |
| `zustand` | 5.0.11 | 0 | 7 | 0 | 0 |
| `playwright` | 1.59.1 | 0 | 4 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 0 |
| `express` | 5.2.1 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 3.4.19 | 0 | 0 | 0 | 1 |
| `vite` | 7.3.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **8,984** | **78** | **5,878** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 0 | 0 | 3 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 0 | 0 | 3 |
| [`ANTHROPIC-003`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7902-L7908) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-004`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7811-L7827) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-005`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L7830-L7900) | 0 | 0 | 0 | 1 |
| [`ANTHROPIC-006`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/resources/messages/messages.ts#L385-L397) | 0 | 0 | 0 | 1 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 0 | 0 | 1 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 0 | 0 | 6 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 0 | 0 | 6 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 0 | 0 | 2 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 2 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 2 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 44 | 6 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 89 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 56 | 12 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 58 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 32 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 6 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 26 | 25 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 31 | 20 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 23 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1,953 | 6 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 1,187 | 1 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 5,400 | 6 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 0 | 1 | 0 |
| [`TAILWIND-003`](https://github.com/tailwindlabs/tailwindcss/blob/9b2c925c19aae46ff4f9cf54a2fa6d2dbac7fa19/packages/tailwindcss/src/index.ts#L871-L875) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 32 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 32 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 32 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 32 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 32 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 32 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 394 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1,747 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 337 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 2,878 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 3 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 301 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 4 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 6 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 5 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 49 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 3 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@anthropic-ai/sdk` 0.115.0 (rules cover 1.x), `@vitejs/plugin-react` 4.7.0, 5.2.0 (rules cover 6.x), `openai` 4.104.0, 6.44.0 (rules cover 7.x), `tailwindcss` 3.4.19 (rules cover 4.x), `vite` 7.3.7 (rules cover 8.x), `vitest` 4.1.12 (rules cover 5.x).
- **Version not found.** The lock file does not show a usable version of `@testing-library/react`, `cors`, `express`, `helmet`, `jsonwebtoken`, `pg`, `react-dom`, `redis`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 216 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@agentclientprotocol/sdk`, `@anthropic-ai/claude-agent-sdk`, `@babel/plugin-transform-flow-strip-types`, `@babel/preset-react`, `@cloudflare/sandbox`, `@cloudflare/workers-types`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@electric-sql/pglite`, `@electric-sql/pglite-tools`, `@electron-toolkit/utils`, `@electron/asar`, `@electron/notarize`, `@eslint/js`, `@excalidraw/excalidraw`, `@excalidraw/mermaid-to-excalidraw`, `@floating-ui/react`, `@formulajs/formulajs`, `@huggingface/transformers`, `@lexical/clipboard`, `@lexical/code`, `@lexical/code-core`, `@lexical/code-prism`, `@lexical/code-shiki`, `@lexical/dragon`, `@lexical/extension`, `@lexical/file`, `@lexical/hashtag`, `@lexical/headless`, `@lexical/history`, `@lexical/html`, `@lexical/link`, `@lexical/list`, `@lexical/mark`, `@lexical/markdown`, `@lexical/overflow`, `@lexical/plain-text`, `@lexical/react`, `@lexical/rich-text`, `@lexical/selection`, `@lexical/table`, `@lexical/text`, `@lexical/utils`, `@lexical/yjs`, `@modelcontextprotocol/ext-apps`, `@modelcontextprotocol/sdk`, `@monaco-editor/react`, `@openai/codex-sdk`, `@opencode-ai/sdk`, `@playwright/test`, `@revolist/react-datagrid`, `@revolist/revogrid`, `@rollup/plugin-inject`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/adm-zip`, `@types/better-sqlite3`, `@types/chrome`, `@types/diff`, `@types/dotenv`, `@types/express`, `@types/glob`, `@types/hast`, `@types/js-yaml`, `@types/jsonwebtoken`, `@types/lodash-es`, `@types/marked`, `@types/mdast`, `@types/node`, `@types/node-fetch`, `@types/papaparse`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/shell-quote`, `@types/uuid`, `@types/ws`, `@usercurrent/sdk-electron`, `@vitest/ui`, `@vscode/ripgrep`, `@xyflow/react`, `@zed-industries/codex-acp`, `abort-controller`, `adm-zip`, `agentkeepalive`, `ajv`, `ajv-draft-04`, `ajv-formats`, `autoprefixer`, `better-sqlite3`, `bufferutil`, `capnweb`, `chardet`, `chokidar`, `concurrently`, `content-type`, `cross-env`, `cross-spawn`, `diff`, `dotenv`, `electron`, `electron-builder`, `electron-log`, `electron-store`, `electron-updater`, `electron-vite`, `elkjs`, `es-module-shims`, `esbuild`, `eslint`, `eventsource`, `eventsource-parser`, `express-rate-limit`, `fake-indexeddb`, `fast-glob`, `form-data-encoder`, `formdata-node`, `fractional-indexing`, `front-matter`, `ghostty-web`, `gifuct-js`, `gifwrap`, `glob`, `graphology`, `graphology-layout-forceatlas2`, `graphology-types`, `heic-decode`, `highlight.js`, `html2canvas`, `ignore`, `jimp`, `jotai`, `jotai-family`, `js-yaml`, `jsdom`, `json-schema-to-ts`, `jszip`, `katex`, `lexical`, `libheif-js`, `lodash-es`, `marked`, `mathjs`, `mermaid`, `minimatch`, `monaco-editor`, `mp4-muxer`, `nanoid`, `node-fetch`, `node-pty`, `onnxruntime-common`, `onnxruntime-node`, `papaparse`, `parse5`, `path-browserify`, `pathe`, `pdfjs-dist`, `picomatch`, `pkce-challenge`, `postcss`, `postcss-import`, `posthog-node`, `prettier`, `prismjs`, `process`, `qrcode`, `raw-body`, `react-diff-view`, `react-error-boundary`, `react-is`, `react-markdown`, `react-syntax-highlighter`, `react-virtuoso`, `recharts`, `refractor`, `rehype-katex`, `remark-gfm`, `remark-math`, `remark-parse`, `semver`, `shell-quote`, `sigma`, `simple-git`, `sql.js`, `terser`, `ts-node`, `tsup`, `tsx`, `turndown`, `typescript`, `typescript-eslint`, `ulid`, `unified`, `unist-util-visit`, `use-undoable`, `utf-8-validate`, `uuid`, `vega`, `vega-embed`, `vega-interpreter`, `vega-lite`, `virtua`, `vite-plugin-dts`, `vite-plugin-static-copy`, `web-streams-polyfill`, `winston`, `wrangler`, `ws`, `y-monaco`, `y-protocols`, `y-websocket`, `yaml`, `yjs`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nimbalyst/nimbalyst.git
cd nimbalyst
git checkout 767640da6213cf81067be684e15a2de6e45fc7f3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
