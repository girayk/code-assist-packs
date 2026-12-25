# DeadWaveWave/opencove

The scan reported no problems. 41 of the 10,704 checks stayed open.

| | |
|---|---|
| Project | [DeadWaveWave/opencove](https://github.com/DeadWaveWave/opencove), "An infinite canvas for Claude Code, Codex, terminals, tasks, and notes." |
| Commit | [`efcd911`](https://github.com/DeadWaveWave/opencove/tree/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 5,944 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10,704 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 9,806 | The code follows the rule |
| Open | 41 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 857 | The rule does not concern this place or the installed version |
| **Total** | **10,704** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DeadWaveWave__opencove.csv.gz](DeadWaveWave__opencove.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 31 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **41** | |

<details>
<summary>All 41 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-005` | [src/contexts/workspace/presentation/renderer/components/shared/WindowCollapseButton.tsx:17](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/shared/WindowCollapseButton.tsx#L17) | Unresolved argument of react#useContext |
| 2 | `REACT-005` | [src/contexts/workspace/presentation/renderer/components/workspaceCanvas/view/WorkspaceSpaceExplorerOverlay.tsx:78](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/workspaceCanvas/view/WorkspaceSpaceExplorerOverlay.tsx#L78) | Unresolved argument of react#default.useContext |
| 3 | `REACT-013` | [src/app/renderer/shell/hooks/useEndpointOverviews.ts:7](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/app/renderer/shell/hooks/useEndpointOverviews.ts#L7) | Unresolved argument of react#useSyncExternalStore |
| 4 | `REACT-013` | [src/contexts/plugins/presentation/renderer/usePluginDetails.ts:24](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/plugins/presentation/renderer/usePluginDetails.ts#L24) | Unresolved argument of react#useSyncExternalStore |
| 5 | `REACT-013` | [src/contexts/plugins/presentation/renderer/usePluginRegistry.ts:54](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/plugins/presentation/renderer/usePluginRegistry.ts#L54) | Unresolved argument of react#useSyncExternalStore |
| 6 | `REACT-013` | [src/contexts/plugins/presentation/renderer/usePluginRegistry.ts:60](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/plugins/presentation/renderer/usePluginRegistry.ts#L60) | Unresolved argument of react#useSyncExternalStore |
| 7 | `REACT-013` | [src/contexts/settings/presentation/renderer/useTerminalDisplayCalibrationProjection.ts:12](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/settings/presentation/renderer/useTerminalDisplayCalibrationProjection.ts#L12) | Unresolved argument of react#useSyncExternalStore |
| 8 | `REACT-013` | [src/contexts/workspace/presentation/renderer/components/terminalNode/TerminalGeometryFeedback.tsx:26](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/terminalNode/TerminalGeometryFeedback.tsx#L26) | Unresolved argument of react#useSyncExternalStore |
| 9 | `REACT-013` | [src/contexts/workspace/presentation/renderer/components/workspaceCanvas/collapse/useCompactThemeMotion.ts:21](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/workspaceCanvas/collapse/useCompactThemeMotion.ts#L21) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-013` | [src/contexts/workspace/presentation/renderer/components/workspaceCanvas/view/WorkspaceCanvasBackground.tsx:55](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/workspaceCanvas/view/WorkspaceCanvasBackground.tsx#L55) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-013` | [src/contexts/workspace/presentation/renderer/components/workspaceCanvas/view/useCanvasLod.ts:18](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/workspaceCanvas/view/useCanvasLod.ts#L18) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-013` | [src/contexts/workspace/presentation/renderer/worktreeInfo/useWorktreeInfo.ts:77](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/worktreeInfo/useWorktreeInfo.ts#L77) | Unresolved argument of react#useSyncExternalStore |
| 13 | `REACT-014` | [src/app/renderer/shell/hooks/useEndpointOverviews.ts:7](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/app/renderer/shell/hooks/useEndpointOverviews.ts#L7) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-014` | [src/contexts/plugins/presentation/renderer/usePluginDetails.ts:24](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/plugins/presentation/renderer/usePluginDetails.ts#L24) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-014` | [src/contexts/plugins/presentation/renderer/usePluginRegistry.ts:54](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/plugins/presentation/renderer/usePluginRegistry.ts#L54) | Unresolved argument of react#useSyncExternalStore |
| 16 | `REACT-014` | [src/contexts/plugins/presentation/renderer/usePluginRegistry.ts:60](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/plugins/presentation/renderer/usePluginRegistry.ts#L60) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-014` | [src/contexts/settings/presentation/renderer/useTerminalDisplayCalibrationProjection.ts:12](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/settings/presentation/renderer/useTerminalDisplayCalibrationProjection.ts#L12) | Unresolved argument of react#useSyncExternalStore |
| 18 | `REACT-014` | [src/contexts/workspace/presentation/renderer/components/terminalNode/TerminalGeometryFeedback.tsx:26](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/terminalNode/TerminalGeometryFeedback.tsx#L26) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-014` | [src/contexts/workspace/presentation/renderer/components/workspaceCanvas/collapse/useCompactThemeMotion.ts:21](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/workspaceCanvas/collapse/useCompactThemeMotion.ts#L21) | Unresolved argument of react#useSyncExternalStore |
| 20 | `REACT-014` | [src/contexts/workspace/presentation/renderer/components/workspaceCanvas/view/WorkspaceCanvasBackground.tsx:55](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/workspaceCanvas/view/WorkspaceCanvasBackground.tsx#L55) | Unresolved argument of react#useSyncExternalStore |
| 21 | `REACT-014` | [src/contexts/workspace/presentation/renderer/worktreeInfo/useWorktreeInfo.ts:77](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/worktreeInfo/useWorktreeInfo.ts#L77) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-022` | [src/contexts/workspace/presentation/renderer/components/workspaceCanvas/hooks/usePtyTaskCompletion.ts:79](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/workspaceCanvas/hooks/usePtyTaskCompletion.ts#L79) | Unresolved argument of react#useEffectEvent |
| 23 | `REACT-DOM-003` | [src/app/renderer/components/CoveSelect.tsx:376](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/app/renderer/components/CoveSelect.tsx#L376) | A condition decides whether react-dom#createPortal runs |
| 24 | `REACT-DOM-003` | [src/app/renderer/components/ui/Tooltip.tsx:197](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/app/renderer/components/ui/Tooltip.tsx#L197) | A condition decides whether react-dom#createPortal runs |
| 25 | `REACT-DOM-003` | [src/contexts/workspace/presentation/renderer/components/terminalNode/links/TerminalLinkSurface.tsx:68](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/terminalNode/links/TerminalLinkSurface.tsx#L68) | A condition decides whether react-dom#createPortal runs |
| 26 | `REACT-DOM-003` | [src/contexts/workspace/presentation/renderer/components/workspaceCanvas/view/WorkspacePixelWall.tsx:453](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/workspace/presentation/renderer/components/workspaceCanvas/view/WorkspacePixelWall.tsx#L453) | A condition decides whether react-dom#createPortal runs |
| 27 | `VITEST-001` | [tests/unit/agentTurnArchive/agentHistoryClear.spec.ts:135](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/agentTurnArchive/agentHistoryClear.spec.ts#L135) | A condition decides whether vitest#vi.spyOn runs |
| 28 | `VITEST-001` | [tests/unit/app/claudeNonClearFuzz.spec.ts:49](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/app/claudeNonClearFuzz.spec.ts#L49) | A condition decides whether vitest#vi.spyOn runs |
| 29 | `VITEST-001` | [tests/unit/app/claudeNonClearFuzz.spec.ts:60](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/app/claudeNonClearFuzz.spec.ts#L60) | A condition decides whether vitest#vi.spyOn runs |
| 30 | `VITEST-001` | [tests/unit/contexts/claudeResumeTranscriptReader.deadline.spec.ts:128](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/contexts/claudeResumeTranscriptReader.deadline.spec.ts#L128) | A condition decides whether vitest#vi.spyOn runs |
| 31 | `VITEST-002` | [src/contexts/plugins/presentation/renderer/PluginReadme.spec.tsx:5](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/contexts/plugins/presentation/renderer/PluginReadme.spec.tsx#L5) | Unresolved argument of vitest#afterEach |
| 32 | `VITEST-002` | [tests/unit/app/agentCompletionSignal.integration.spec.tsx:21](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/app/agentCompletionSignal.integration.spec.tsx#L21) | Unresolved argument of vitest#afterEach |
| 33 | `VITEST-002` | [tests/unit/app/agentStandbyTerminalNotification.spec.ts:89](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/app/agentStandbyTerminalNotification.spec.ts#L89) | Unresolved argument of vitest#afterEach |
| 34 | `VITEST-002` | [tests/unit/app/claudeNonClearFuzz.spec.ts:25](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/app/claudeNonClearFuzz.spec.ts#L25) | A condition decides whether vitest#beforeAll runs |
| 35 | `VITEST-002` | [tests/unit/app/claudeNonClearFuzz.spec.ts:36](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/app/claudeNonClearFuzz.spec.ts#L36) | A condition decides whether vitest#afterAll runs |
| 36 | `VITEST-002` | [tests/unit/contexts/canvasNodeTypes.readers.spec.tsx:176](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/contexts/canvasNodeTypes.readers.spec.tsx#L176) | Unresolved argument of vitest#afterEach |
| 37 | `VITEST-002` | [tests/unit/contexts/canvasNodeTypes.spaceSubscription.spec.tsx:200](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/contexts/canvasNodeTypes.spaceSubscription.spec.tsx#L200) | Unresolved argument of vitest#afterEach |
| 38 | `VITEST-002` | [tests/unit/contexts/filesystemNativeDrop.spec.tsx:134](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/contexts/filesystemNativeDrop.spec.tsx#L134) | Unresolved argument of vitest#afterEach |
| 39 | `VITEST-002` | [tests/unit/contexts/filesystemNodes.lifecycle.spec.tsx:129](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/contexts/filesystemNodes.lifecycle.spec.tsx#L129) | Unresolved argument of vitest#afterEach |
| 40 | `VITEST-002` | [tests/unit/workspaceCanvas/nodeCreation.visibleGeometry.spec.tsx:70](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/tests/unit/workspaceCanvas/nodeCreation.visibleGeometry.spec.tsx#L70) | Unresolved argument of vitest#afterEach |
| 41 | `ZOD-027` | [src/shared/contracts/dto/eventStream.ts:80](https://github.com/DeadWaveWave/opencove/blob/efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda/src/shared/contracts/dto/eventStream.ts#L80) | Unresolved argument of zod#object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 3,591 | 0 | 856 |
| `vitest` | 5.1.2 | 0 | 3,400 | 14 | 0 |
| `react` | 19.3.1 | 0 | 2,058 | 22 | 0 |
| `zod` | 4.6.7 | 0 | 695 | 1 | 0 |
| `zustand` | 5.1.0 | 0 | 30 | 0 | 0 |
| `drizzle-orm` | 0.45.4 | 0 | 18 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 7 | 4 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `vite` | 8.4.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **9,806** | **41** | **857** |

<details>
<summary>Results by rule (57 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DRIZZLE-003`](https://github.com/drizzle-team/drizzle-orm/blob/eab8bedbb65d5429c54e612ddbd88aa23091d398/drizzle-orm/src/sqlite-core/table.ts#L189-L199) | 0 | 18 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 15 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 5 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 22 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 27 | 2 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 18 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 10 | 10 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 11 | 9 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 432 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 221 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1,288 | 0 | 0 |
| [`REACT-019`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L455-L462) | 0 | 1 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 4 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 6 | 4 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 705 | 0 | 28 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 224 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 733 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 224 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 28 | 0 | 705 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 101 | 0 | 123 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 449 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 168 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 733 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 224 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 555 | 4 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 1,176 | 10 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 255 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1,107 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 305 | 0 | 0 |
| [`VITEST-010`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L246-L258) | 0 | 1 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 42 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 9 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 9 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 114 | 1 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 41 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 58 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 422 | 0 | 0 |
| [`ZUSTAND-001`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/package.json#L89-L91) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 12 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 12 | 0 | 0 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 4 | 0 | 0 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `vitest`, so their rules did not run.
- **No rule pack.** 49 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@electron-toolkit/tsconfig`, `@electron-toolkit/utils`, `@playwright/test`, `@secretlint/secretlint-rule-preset-recommend`, `@testing-library/jest-dom`, `@types/better-sqlite3`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/ws`, `@vitest/coverage-v8`, `@xterm/addon-fit`, `@xterm/addon-ligatures`, `@xterm/addon-search`, `@xterm/addon-serialize`, `@xterm/addon-unicode11`, `@xterm/addon-webgl`, `@xterm/xterm`, `@xyflow/react`, `better-sqlite3`, `clsx`, `dmg-builder`, `drizzle-kit`, `electron`, `electron-builder`, `electron-builder-squirrel-windows`, `electron-updater`, `electron-vite`, `font-list`, `happy-dom`, `knip`, `monaco-editor`, `node-pty`, `oxlint`, `postcss`, `postcss-selector-parser`, `postcss-value-parser`, `prettier`, `react-markdown`, `remark-gfm`, `secretlint`, `semver`, `typescript`, `typescript6`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DeadWaveWave/opencove.git
cd opencove
git checkout efcd911ee7ec1dc8ca945eb1d34ba5dac75c9cda
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
