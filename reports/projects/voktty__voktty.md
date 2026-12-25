# voktty/voktty

The scan reported no problems. 103 of the 8,640 checks stayed open.

| | |
|---|---|
| Project | [voktty/voktty](https://github.com/voktty/voktty) |
| Commit | [`1797f32`](https://github.com/voktty/voktty/tree/1797f3294f183a9457171fa4487ad4fdb0c9a585) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3,049 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 8,640 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 8,535 | The code follows the rule |
| Open | 103 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **8,640** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [voktty__voktty.csv.gz](voktty__voktty.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 94 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 9 | It is added in a way that the source does not show completely. |
| **Total** | **103** | |

<details>
<summary>All 103 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [src/modules/ai/components/AgentRunBridge.test.tsx:97](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AgentRunBridge.test.tsx#L97) | Unresolved argument of react#createElement |
| 2 | `REACT-001` | [src/modules/ai/components/AiChatActions.test.tsx:98](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiChatActions.test.tsx#L98) | Unresolved argument of react#createElement |
| 3 | `REACT-001` | [src/modules/ai/components/AiComposerInput.citations.test.tsx:83](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.citations.test.tsx#L83) | Unresolved argument of react#createElement |
| 4 | `REACT-001` | [src/modules/ai/components/AiComposerInput.citations.test.tsx:109](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.citations.test.tsx#L109) | Unresolved argument of react#createElement |
| 5 | `REACT-001` | [src/modules/ai/components/AiComposerInput.citations.test.tsx:132](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.citations.test.tsx#L132) | Unresolved argument of react#createElement |
| 6 | `REACT-001` | [src/modules/ai/components/AiComposerInput.citations.test.tsx:165](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.citations.test.tsx#L165) | Unresolved argument of react#createElement |
| 7 | `REACT-001` | [src/modules/ai/components/AiComposerInput.citations.test.tsx:182](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.citations.test.tsx#L182) | Unresolved argument of react#createElement |
| 8 | `REACT-001` | [src/modules/ai/components/AiComposerInput.citations.test.tsx:193](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.citations.test.tsx#L193) | Unresolved argument of react#createElement |
| 9 | `REACT-001` | [src/modules/ai/components/AiComposerInput.projectCitations.test.tsx:166](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.projectCitations.test.tsx#L166) | Unresolved argument of react#createElement |
| 10 | `REACT-001` | [src/modules/ai/components/AiComposerInput.projectCitations.test.tsx:166](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.projectCitations.test.tsx#L166) | Unresolved argument of react#createElement |
| 11 | `REACT-001` | [src/modules/ai/components/AiComposerInput.projectCitations.test.tsx:167](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.projectCitations.test.tsx#L167) | Unresolved argument of react#createElement |
| 12 | `REACT-001` | [src/modules/ai/components/AiComposerInput.projectCitations.test.tsx:180](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.projectCitations.test.tsx#L180) | Unresolved argument of react#createElement |
| 13 | `REACT-001` | [src/modules/ai/components/AiComposerInput.projectCitations.test.tsx:192](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.projectCitations.test.tsx#L192) | Unresolved argument of react#createElement |
| 14 | `REACT-001` | [src/modules/ai/components/AiComposerInput.projectCitations.test.tsx:218](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/components/AiComposerInput.projectCitations.test.tsx#L218) | Unresolved argument of react#createElement |
| 15 | `REACT-001` | [src/modules/ai/hooks/useWhisperRecording.test.tsx:56](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/hooks/useWhisperRecording.test.tsx#L56) | Unresolved argument of react#createElement |
| 16 | `REACT-001` | [src/modules/ai/hooks/useWhisperRecording.test.tsx:207](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/hooks/useWhisperRecording.test.tsx#L207) | Unresolved argument of react#createElement |
| 17 | `REACT-001` | [src/modules/ai/hooks/useWhisperRecording.test.tsx:207](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/hooks/useWhisperRecording.test.tsx#L207) | Unresolved argument of react#createElement |
| 18 | `REACT-001` | [src/modules/ai/hooks/useWorkspaceFiles.test.tsx:24](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/hooks/useWorkspaceFiles.test.tsx#L24) | Unresolved argument of react#createElement |
| 19 | `REACT-001` | [src/modules/ai/lib/composerOwnership.test.tsx:90](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/lib/composerOwnership.test.tsx#L90) | Unresolved argument of react#createElement |
| 20 | `REACT-001` | [src/modules/ai/lib/composerOwnership.test.tsx:90](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/lib/composerOwnership.test.tsx#L90) | Unresolved argument of react#createElement |
| 21 | `REACT-001` | [src/modules/ai/lib/composerOwnership.test.tsx:271](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/lib/composerOwnership.test.tsx#L271) | Unresolved argument of react#createElement |
| 22 | `REACT-001` | [src/modules/ai/lib/composerOwnership.test.tsx:274](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/lib/composerOwnership.test.tsx#L274) | Unresolved argument of react#createElement |
| 23 | `REACT-001` | [src/modules/ai/lib/composerOwnership.test.tsx:274](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/lib/composerOwnership.test.tsx#L274) | Unresolved argument of react#createElement |
| 24 | `REACT-001` | [src/modules/ai/lib/useAiLiveBridge.test.tsx:93](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/lib/useAiLiveBridge.test.tsx#L93) | Unresolved argument of react#createElement |
| 25 | `REACT-001` | [src/modules/ai/lib/useAiLiveBridge.test.tsx:93](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/lib/useAiLiveBridge.test.tsx#L93) | Unresolved argument of react#createElement |
| 26 | `REACT-001` | [src/modules/ai/lib/useAiLiveBridge.test.tsx:94](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/lib/useAiLiveBridge.test.tsx#L94) | Unresolved argument of react#createElement |
| 27 | `REACT-001` | [src/modules/harness/surfaces/TranscriptPool.test.ts:49](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/surfaces/TranscriptPool.test.ts#L49) | A condition decides whether react#createElement runs |
| 28 | `REACT-001` | [src/modules/harness/surfaces/TranscriptPool.test.ts:52](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/surfaces/TranscriptPool.test.ts#L52) | A condition decides whether react#createElement runs |
| 29 | `REACT-001` | [src/modules/harness/surfaces/TranscriptPool.test.ts:55](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/surfaces/TranscriptPool.test.ts#L55) | A condition decides whether react#createElement runs |
| 30 | `REACT-001` | [src/modules/spaces/lib/harnessBoot.test.tsx:107](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/spaces/lib/harnessBoot.test.tsx#L107) | Unresolved argument of react#createElement |
| 31 | `REACT-001` | [src/modules/spaces/lib/useSpacesBoot.test.tsx:65](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/spaces/lib/useSpacesBoot.test.tsx#L65) | Unresolved argument of react#createElement |
| 32 | `REACT-002` | [src/modules/explorer/ExplorerEntryPreview.tsx:161](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/explorer/ExplorerEntryPreview.tsx#L161) | A condition decides whether react#cloneElement runs |
| 33 | `REACT-013` | [src/modules/explorer/lib/useFilenameSearchSource.ts:22](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/explorer/lib/useFilenameSearchSource.ts#L22) | Unresolved argument of react#useSyncExternalStore |
| 34 | `REACT-013` | [src/modules/harness/components/HarnessWindowHost.tsx:163](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/components/HarnessWindowHost.tsx#L163) | Unresolved argument of react#useSyncExternalStore |
| 35 | `REACT-013` | [src/modules/harness/components/HarnessWindowHost.tsx:167](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/components/HarnessWindowHost.tsx#L167) | Unresolved argument of react#useSyncExternalStore |
| 36 | `REACT-013` | [src/modules/harness/components/HarnessWindowHost.tsx:170](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/components/HarnessWindowHost.tsx#L170) | Unresolved argument of react#useSyncExternalStore |
| 37 | `REACT-013` | [src/modules/harness/hooks/useGitFileStatuses.ts:175](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useGitFileStatuses.ts#L175) | Unresolved argument of react#useSyncExternalStore |
| 38 | `REACT-013` | [src/modules/harness/hooks/useHarnessSessionEngine.promptSource.test.ts:112](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useHarnessSessionEngine.promptSource.test.ts#L112) | Unresolved argument of react#useSyncExternalStore |
| 39 | `REACT-013` | [src/modules/harness/hooks/useHarnessSessionEngine.test.ts:97](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useHarnessSessionEngine.test.ts#L97) | Unresolved argument of react#useSyncExternalStore |
| 40 | `REACT-013` | [src/modules/harness/hooks/useHarnessSessions.ts:14](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useHarnessSessions.ts#L14) | Unresolved argument of react#useSyncExternalStore |
| 41 | `REACT-013` | [src/modules/harness/hooks/useHarnessTerminalRecovery.tsx:50](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useHarnessTerminalRecovery.tsx#L50) | Unresolved argument of react#useSyncExternalStore |
| 42 | `REACT-013` | [src/modules/harness/hooks/useHarnessWindowNavigation.ts:25](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useHarnessWindowNavigation.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 43 | `REACT-013` | [src/modules/harness/hooks/useProjectBranches.ts:134](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useProjectBranches.ts#L134) | Unresolved argument of react#useSyncExternalStore |
| 44 | `REACT-013` | [src/modules/harness/hooks/useProjectDiffStats.ts:119](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useProjectDiffStats.ts#L119) | Unresolved argument of react#useSyncExternalStore |
| 45 | `REACT-013` | [src/modules/harness/hooks/useProjectWorktrees.ts:112](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useProjectWorktrees.ts#L112) | Unresolved argument of react#useSyncExternalStore |
| 46 | `REACT-013` | [src/modules/harness/hooks/useSessionDiffStats.ts:124](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useSessionDiffStats.ts#L124) | Unresolved argument of react#useSyncExternalStore |
| 47 | `REACT-013` | [src/modules/harness/lib/paneDrop.ts:47](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/lib/paneDrop.ts#L47) | Unresolved argument of react#useSyncExternalStore |
| 48 | `REACT-013` | [src/modules/harness/lib/useProjectFileCatalog.ts:22](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/lib/useProjectFileCatalog.ts#L22) | Unresolved argument of react#useSyncExternalStore |
| 49 | `REACT-013` | [src/modules/harness/surfaces/TranscriptPool.tsx:129](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/surfaces/TranscriptPool.tsx#L129) | Unresolved argument of react#useSyncExternalStore |
| 50 | `REACT-013` | [src/modules/orchestration/ui/OrchestrationPreview.tsx:452](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/orchestration/ui/OrchestrationPreview.tsx#L452) | Unresolved argument of react#useSyncExternalStore |
| 51 | `REACT-013` | [src/modules/orchestration/ui/OrchestrationSidebarAgents.tsx:26](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/orchestration/ui/OrchestrationSidebarAgents.tsx#L26) | Unresolved argument of react#useSyncExternalStore |
| 52 | `REACT-013` | [src/modules/remote/useProjectFileSource.ts:16](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/remote/useProjectFileSource.ts#L16) | Unresolved argument of react#useSyncExternalStore |
| 53 | `REACT-013` | [src/modules/spaces/lib/useSpacePersistence.ts:41](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/spaces/lib/useSpacePersistence.ts#L41) | Unresolved argument of react#useSyncExternalStore |
| 54 | `REACT-013` | [src/modules/statusbar/StatusBar.tsx:187](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/statusbar/StatusBar.tsx#L187) | Unresolved argument of react#useSyncExternalStore |
| 55 | `REACT-013` | [src/modules/terminal/TerminalSurface.tsx:44](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/terminal/TerminalSurface.tsx#L44) | Unresolved argument of react#useSyncExternalStore |
| 56 | `REACT-013` | [src/modules/terminal/block/BlockWatermark.tsx:25](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/terminal/block/BlockWatermark.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 57 | `REACT-013` | [src/modules/terminal/history/CommandHistoryModal.tsx:69](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/terminal/history/CommandHistoryModal.tsx#L69) | Unresolved argument of react#useSyncExternalStore |
| 58 | `REACT-013` | [src/modules/terminal/lib/useTerminalSession.ts:260](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/terminal/lib/useTerminalSession.ts#L260) | Unresolved argument of react#useSyncExternalStore |
| 59 | `REACT-013` | [src/modules/terminal/lib/useTerminalSession.ts:340](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/terminal/lib/useTerminalSession.ts#L340) | Unresolved argument of react#useSyncExternalStore |
| 60 | `REACT-013` | [src/modules/workspace-kit/components/MemoryConversation.tsx:25](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/workspace-kit/components/MemoryConversation.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 61 | `REACT-013` | [src/modules/workspace-kit/components/MemoryConversation.tsx:29](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/workspace-kit/components/MemoryConversation.tsx#L29) | Unresolved argument of react#useSyncExternalStore |
| 62 | `REACT-014` | [src/modules/explorer/lib/useFilenameSearchSource.ts:22](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/explorer/lib/useFilenameSearchSource.ts#L22) | Unresolved argument of react#useSyncExternalStore |
| 63 | `REACT-014` | [src/modules/harness/components/HarnessWindowHost.tsx:163](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/components/HarnessWindowHost.tsx#L163) | Unresolved argument of react#useSyncExternalStore |
| 64 | `REACT-014` | [src/modules/harness/components/HarnessWindowHost.tsx:167](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/components/HarnessWindowHost.tsx#L167) | Unresolved argument of react#useSyncExternalStore |
| 65 | `REACT-014` | [src/modules/harness/components/HarnessWindowHost.tsx:170](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/components/HarnessWindowHost.tsx#L170) | Unresolved argument of react#useSyncExternalStore |
| 66 | `REACT-014` | [src/modules/harness/hooks/useGitFileStatuses.ts:175](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useGitFileStatuses.ts#L175) | Unresolved argument of react#useSyncExternalStore |
| 67 | `REACT-014` | [src/modules/harness/hooks/useHarnessSessionEngine.promptSource.test.ts:112](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useHarnessSessionEngine.promptSource.test.ts#L112) | Unresolved argument of react#useSyncExternalStore |
| 68 | `REACT-014` | [src/modules/harness/hooks/useHarnessSessionEngine.test.ts:97](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useHarnessSessionEngine.test.ts#L97) | Unresolved argument of react#useSyncExternalStore |
| 69 | `REACT-014` | [src/modules/harness/hooks/useHarnessSessions.ts:14](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useHarnessSessions.ts#L14) | Unresolved argument of react#useSyncExternalStore |
| 70 | `REACT-014` | [src/modules/harness/hooks/useHarnessTerminalRecovery.tsx:50](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useHarnessTerminalRecovery.tsx#L50) | Unresolved argument of react#useSyncExternalStore |
| 71 | `REACT-014` | [src/modules/harness/hooks/useHarnessWindowNavigation.ts:25](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useHarnessWindowNavigation.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 72 | `REACT-014` | [src/modules/harness/hooks/useProjectBranches.ts:134](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useProjectBranches.ts#L134) | Unresolved argument of react#useSyncExternalStore |
| 73 | `REACT-014` | [src/modules/harness/hooks/useProjectDiffStats.ts:119](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useProjectDiffStats.ts#L119) | Unresolved argument of react#useSyncExternalStore |
| 74 | `REACT-014` | [src/modules/harness/hooks/useProjectWorktrees.ts:112](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useProjectWorktrees.ts#L112) | Unresolved argument of react#useSyncExternalStore |
| 75 | `REACT-014` | [src/modules/harness/hooks/useSessionDiffStats.ts:124](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/hooks/useSessionDiffStats.ts#L124) | Unresolved argument of react#useSyncExternalStore |
| 76 | `REACT-014` | [src/modules/harness/lib/paneDrop.ts:47](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/lib/paneDrop.ts#L47) | Unresolved argument of react#useSyncExternalStore |
| 77 | `REACT-014` | [src/modules/harness/lib/useProjectFileCatalog.ts:22](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/lib/useProjectFileCatalog.ts#L22) | Unresolved argument of react#useSyncExternalStore |
| 78 | `REACT-014` | [src/modules/harness/surfaces/TranscriptPool.tsx:129](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/surfaces/TranscriptPool.tsx#L129) | Unresolved argument of react#useSyncExternalStore |
| 79 | `REACT-014` | [src/modules/notes-board/lib/useAgentHandoffTargets.ts:58](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/notes-board/lib/useAgentHandoffTargets.ts#L58) | Unresolved argument of react#useSyncExternalStore |
| 80 | `REACT-014` | [src/modules/orchestration/ui/OrchestrationPreview.tsx:452](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/orchestration/ui/OrchestrationPreview.tsx#L452) | Unresolved argument of react#useSyncExternalStore |
| 81 | `REACT-014` | [src/modules/orchestration/ui/OrchestrationSidebarAgents.tsx:26](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/orchestration/ui/OrchestrationSidebarAgents.tsx#L26) | Unresolved argument of react#useSyncExternalStore |
| 82 | `REACT-014` | [src/modules/remote/useProjectFileSource.ts:16](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/remote/useProjectFileSource.ts#L16) | Unresolved argument of react#useSyncExternalStore |
| 83 | `REACT-014` | [src/modules/spaces/lib/useSpacePersistence.ts:41](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/spaces/lib/useSpacePersistence.ts#L41) | Unresolved argument of react#useSyncExternalStore |
| 84 | `REACT-014` | [src/modules/statusbar/StatusBar.tsx:187](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/statusbar/StatusBar.tsx#L187) | Unresolved argument of react#useSyncExternalStore |
| 85 | `REACT-014` | [src/modules/terminal/TerminalSurface.tsx:44](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/terminal/TerminalSurface.tsx#L44) | Unresolved argument of react#useSyncExternalStore |
| 86 | `REACT-014` | [src/modules/terminal/block/BlockWatermark.tsx:25](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/terminal/block/BlockWatermark.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 87 | `REACT-014` | [src/modules/terminal/history/CommandHistoryModal.tsx:69](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/terminal/history/CommandHistoryModal.tsx#L69) | Unresolved argument of react#useSyncExternalStore |
| 88 | `REACT-014` | [src/modules/terminal/lib/useTerminalSession.ts:260](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/terminal/lib/useTerminalSession.ts#L260) | Unresolved argument of react#useSyncExternalStore |
| 89 | `REACT-014` | [src/modules/terminal/lib/useTerminalSession.ts:340](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/terminal/lib/useTerminalSession.ts#L340) | Unresolved argument of react#useSyncExternalStore |
| 90 | `REACT-014` | [src/modules/workspace-kit/components/MemoryConversation.tsx:25](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/workspace-kit/components/MemoryConversation.tsx#L25) | Unresolved argument of react#useSyncExternalStore |
| 91 | `REACT-014` | [src/modules/workspace-kit/components/MemoryConversation.tsx:29](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/workspace-kit/components/MemoryConversation.tsx#L29) | Unresolved argument of react#useSyncExternalStore |
| 92 | `REACT-016` | [src/modules/preview/lib/usePreviewFileNavigation.ts:50](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/preview/lib/usePreviewFileNavigation.ts#L50) | Unresolved argument of react#useLayoutEffect |
| 93 | `REACT-016` | [src/modules/preview/lib/usePreviewOpening.ts:66](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/preview/lib/usePreviewOpening.ts#L66) | Unresolved argument of react#useLayoutEffect |
| 94 | `REACT-016` | [src/modules/surfaces/lib/useEditorSplitCreation.ts:58](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/surfaces/lib/useEditorSplitCreation.ts#L58) | Unresolved argument of react#useLayoutEffect |
| 95 | `REACT-016` | [src/modules/surfaces/lib/useTabGitSplit.ts:66](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/surfaces/lib/useTabGitSplit.ts#L66) | Unresolved argument of react#useLayoutEffect |
| 96 | `REACT-016` | [src/modules/surfaces/lib/useTabPreviewSplit.ts:59](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/surfaces/lib/useTabPreviewSplit.ts#L59) | Unresolved argument of react#useLayoutEffect |
| 97 | `REACT-DOM-001` | [src/modules/ai/hooks/useWorkspaceFiles.test.tsx:23](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/ai/hooks/useWorkspaceFiles.test.tsx#L23) | Unresolved argument of react-dom/client#createRoot |
| 98 | `REACT-DOM-003` | [src/modules/explorer/FileExplorer.tsx:1549](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/explorer/FileExplorer.tsx#L1549) | A condition decides whether react-dom#createPortal runs |
| 99 | `REACT-DOM-003` | [src/modules/git-history/views/GitHistoryView.tsx:845](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/git-history/views/GitHistoryView.tsx#L845) | A condition decides whether react-dom#createPortal runs |
| 100 | `REACT-DOM-003` | [src/modules/harness/chrome/SwitchBranchDialog.tsx:234](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/chrome/SwitchBranchDialog.tsx#L234) | A condition decides whether react-dom#createPortal runs |
| 101 | `REACT-DOM-003` | [src/modules/harness/surfaces/SessionSurface.tsx:25](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/surfaces/SessionSurface.tsx#L25) | Unresolved argument of react-dom#createPortal |
| 102 | `REACT-DOM-003` | [src/modules/spaces/SpaceSwitcher.tsx:536](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/spaces/SpaceSwitcher.tsx#L536) | A condition decides whether react-dom#createPortal runs |
| 103 | `VITEST-001` | [src/modules/harness/components/HarnessWindowHost.test.tsx:1773](https://github.com/voktty/voktty/blob/1797f3294f183a9457171fa4487ad4fdb0c9a585/src/modules/harness/components/HarnessWindowHost.test.tsx#L1773) | A condition decides whether vitest#vi.spyOn runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.8 | 0 | 4,776 | 96 | 0 |
| `vitest` | 5.1.0 | 0 | 3,089 | 1 | 0 |
| `react-dom` | 19.2.8 | 0 | 291 | 6 | 0 |
| `zod` | 4.5.4 | 0 | 167 | 0 | 0 |
| `zustand` | 5.0.15 | 0 | 120 | 0 | 0 |
| `ai` | 7.0.93 | 0 | 86 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `vite` | 8.2.2 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **8,535** | **103** | **2** |

<details>
<summary>Results by rule (44 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AI-SDK-001`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/package.json#L91-L93) | 0 | 1 | 0 | 0 |
| [`AI-SDK-006`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L258-L267) | 0 | 15 | 0 | 0 |
| [`AI-SDK-008`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/content/docs/08-migration-guides/26-migration-guide-5-0.mdx#L516-L546) | 0 | 42 | 0 | 0 |
| [`AI-SDK-009`](https://github.com/vercel/ai/blob/2c0eaadde765c073535dfe668dbcea3e1dc56c0c/packages/ai/src/generate-text/generate-text.ts#L199-L201) | 0 | 28 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 245 | 31 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 63 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 54 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 95 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 9 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 4 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 3 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 32 | 29 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 31 | 30 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 8 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1,148 | 5 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 437 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 2,646 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 277 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 14 | 5 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 190 | 1 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 964 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 358 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1,475 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 101 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 61 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 8 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 8 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 86 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 59 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 59 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 113 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ai-sdk/anthropic`, `@ai-sdk/cerebras`, `@ai-sdk/google`, `@ai-sdk/groq`, `@ai-sdk/openai`, `@ai-sdk/openai-compatible`, `@ai-sdk/react`, `@ai-sdk/xai`, `@babel/core`, `@biomejs/biome`, `@codemirror/autocomplete`, `@codemirror/commands`, `@codemirror/lang-css`, `@codemirror/lang-go`, `@codemirror/lang-html`, `@codemirror/lang-javascript`, `@codemirror/lang-json`, `@codemirror/lang-markdown`, `@codemirror/lang-php`, `@codemirror/lang-python`, `@codemirror/lang-rust`, `@codemirror/lang-vue`, `@codemirror/language`, `@codemirror/legacy-modes`, `@codemirror/lint`, `@codemirror/merge`, `@codemirror/search`, `@codemirror/state`, `@codemirror/view`, `@fontsource-variable/inter`, `@fontsource/jetbrains-mono`, `@hugeicons/core-free-icons`, `@hugeicons/react`, `@iconify-json/catppuccin`, `@lezer/common`, `@lezer/highlight`, `@radix-ui/react-use-controllable-state`, `@replit/codemirror-lang-svelte`, `@replit/codemirror-minimap`, `@replit/codemirror-vim`, `@rolldown/plugin-babel`, `@size-limit/file`, `@streamdown/code`, `@streamdown/mermaid`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@tauri-apps/api`, `@tauri-apps/cli`, `@tauri-apps/plugin-autostart`, `@tauri-apps/plugin-clipboard-manager`, `@tauri-apps/plugin-dialog`, `@tauri-apps/plugin-log`, `@tauri-apps/plugin-notification`, `@tauri-apps/plugin-opener`, `@tauri-apps/plugin-os`, `@tauri-apps/plugin-process`, `@tauri-apps/plugin-store`, `@tauri-apps/plugin-updater`, `@tauri-apps/plugin-window-state`, `@types/node`, `@types/qrcode`, `@types/react`, `@types/react-dom`, `@uiw/codemirror-theme-atomone`, `@uiw/codemirror-theme-aura`, `@uiw/codemirror-theme-copilot`, `@uiw/codemirror-theme-github`, `@uiw/codemirror-theme-gruvbox-dark`, `@uiw/codemirror-theme-nord`, `@uiw/codemirror-theme-tokyo-night`, `@uiw/codemirror-theme-xcode`, `@uiw/codemirror-themes`, `@uiw/react-codemirror`, `@xterm/addon-fit`, `@xterm/addon-search`, `@xterm/addon-serialize`, `@xterm/addon-web-links`, `@xterm/addon-webgl`, `@xterm/xterm`, `@zxing/browser`, `babel-plugin-react-compiler`, `class-variance-authority`, `clsx`, `cmdk`, `codemirror`, `codemirror-languageserver`, `cuelume`, `happy-dom`, `knip`, `mermaid`, `panelui-web`, `prettier`, `qrcode`, `radix-ui`, `react-compiler-healthcheck`, `react-material-icon-theme`, `react-resizable-panels`, `react-scan`, `rehype-harden`, `remend`, `rollup-plugin-visualizer`, `shadcn`, `shiki`, `size-limit`, `sonner`, `streamdown`, `tailwind-merge`, `tw-animate-css`, `typescript`, `uisfx`, `unified`, `use-stick-to-bottom`, `vite-plugin-inspect`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/voktty/voktty.git
cd voktty
git checkout 1797f3294f183a9457171fa4487ad4fdb0c9a585
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
