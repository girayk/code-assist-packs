# Augani/openreel-video

The scan reported no problems. 31 of the 10,602 checks stayed open.

| | |
|---|---|
| Project | [Augani/openreel-video](https://github.com/Augani/openreel-video), "Professional video, audio, and photo editing in your browser" |
| Commit | [`a245e66`](https://github.com/Augani/openreel-video/tree/a245e661f4a674e490667861df5f06419abb5d37) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4,031 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10,602 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6,909 | The code follows the rule |
| Open | 31 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,662 | The rule does not concern this place or the installed version |
| **Total** | **10,602** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Augani__openreel-video.csv.gz](Augani__openreel-video.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 26 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 5 | It is added in a way that the source does not show completely. |
| **Total** | **31** | |

<details>
<summary>All 31 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [apps/web/src/components/editor/inspector/lazy-inspector-panels.tsx:22](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/inspector/lazy-inspector-panels.tsx#L22) | A condition decides whether react#default.createElement runs |
| 2 | `REACT-001` | [apps/web/src/components/editor/inspector/lazy-inspector-panels.tsx:24](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/inspector/lazy-inspector-panels.tsx#L24) | A condition decides whether react#default.createElement runs |
| 3 | `REACT-001` | [apps/web/src/components/editor/inspector/lazy-retry.tsx:104](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/inspector/lazy-retry.tsx#L104) | Unresolved argument of react#default.createElement |
| 4 | `REACT-007` | [apps/web/src/components/onboarding/shell/OnboardingHost.tsx:20](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/onboarding/shell/OnboardingHost.tsx#L20) | Unresolved argument of react#lazy |
| 5 | `REACT-007` | [apps/web/src/components/onboarding/shell/OnboardingHost.tsx:21](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/onboarding/shell/OnboardingHost.tsx#L21) | Unresolved argument of react#lazy |
| 6 | `REACT-007` | [apps/web/src/components/onboarding/shell/OnboardingHost.tsx:22](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/onboarding/shell/OnboardingHost.tsx#L22) | Unresolved argument of react#lazy |
| 7 | `REACT-007` | [apps/web/src/components/onboarding/shell/OnboardingHost.tsx:23](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/onboarding/shell/OnboardingHost.tsx#L23) | Unresolved argument of react#lazy |
| 8 | `REACT-007` | [apps/web/src/main.tsx:130](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/main.tsx#L130) | A condition decides whether react#default.lazy runs |
| 9 | `REACT-013` | [apps/web/src/components/editor/BackgroundTasksList.tsx:26](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/BackgroundTasksList.tsx#L26) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-013` | [apps/web/src/components/editor/BackgroundTasksPanel.tsx:11](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/BackgroundTasksPanel.tsx#L11) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-013` | [apps/web/src/components/editor/chat/useAIUndoAvailability.ts:25](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/chat/useAIUndoAvailability.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-013` | [apps/web/src/components/editor/panels/WorkspaceRecipesPanel.tsx:147](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/panels/WorkspaceRecipesPanel.tsx#L147) | Unresolved argument of react#useSyncExternalStore |
| 13 | `REACT-013` | [apps/web/src/components/editor/panels/effect-previews/EffectPreviewRuntime.tsx:144](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/panels/effect-previews/EffectPreviewRuntime.tsx#L144) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-013` | [apps/web/src/components/onboarding/learn/LessonBar.tsx:20](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/onboarding/learn/LessonBar.tsx#L20) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-013` | [apps/web/src/components/onboarding/learn/lesson-ui.tsx:40](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/onboarding/learn/lesson-ui.tsx#L40) | Unresolved argument of react#useSyncExternalStore |
| 16 | `REACT-013` | [apps/web/src/services/global-transition-presets.ts:208](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/services/global-transition-presets.ts#L208) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-013` | [packages/i18n/src/react.ts:10](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/packages/i18n/src/react.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 18 | `REACT-013` | [packages/i18n/src/react.ts:23](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/packages/i18n/src/react.ts#L23) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-014` | [apps/web/src/components/editor/BackgroundTasksList.tsx:26](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/BackgroundTasksList.tsx#L26) | Unresolved argument of react#useSyncExternalStore |
| 20 | `REACT-014` | [apps/web/src/components/editor/BackgroundTasksPanel.tsx:11](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/BackgroundTasksPanel.tsx#L11) | Unresolved argument of react#useSyncExternalStore |
| 21 | `REACT-014` | [apps/web/src/components/editor/chat/useAIUndoAvailability.ts:25](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/chat/useAIUndoAvailability.ts#L25) | Unresolved argument of react#useSyncExternalStore |
| 22 | `REACT-014` | [apps/web/src/components/editor/panels/effect-previews/EffectPreviewRuntime.tsx:144](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/panels/effect-previews/EffectPreviewRuntime.tsx#L144) | Unresolved argument of react#useSyncExternalStore |
| 23 | `REACT-014` | [apps/web/src/services/global-transition-presets.ts:208](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/services/global-transition-presets.ts#L208) | Unresolved argument of react#useSyncExternalStore |
| 24 | `REACT-014` | [packages/i18n/src/react.ts:10](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/packages/i18n/src/react.ts#L10) | Unresolved argument of react#useSyncExternalStore |
| 25 | `REACT-014` | [packages/i18n/src/react.ts:23](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/packages/i18n/src/react.ts#L23) | Unresolved argument of react#useSyncExternalStore |
| 26 | `REACT-016` | [apps/web/src/components/editor/KeyframeEditorPanel.tsx:324](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/KeyframeEditorPanel.tsx#L324) | Unresolved argument of react#useEffect |
| 27 | `REACT-016` | [apps/web/src/components/editor/MulticamMonitor.tsx:102](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/MulticamMonitor.tsx#L102) | Unresolved argument of react#useEffect |
| 28 | `REACT-016` | [apps/web/src/components/editor/project-panel/MediaGridView.tsx:101](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/project-panel/MediaGridView.tsx#L101) | Unresolved argument of react#useLayoutEffect |
| 29 | `REACT-DOM-001` | [apps/web/src/main.tsx:93](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/main.tsx#L93) | A condition decides whether react-dom/client#default.createRoot runs |
| 30 | `REACT-DOM-003` | [apps/web/src/components/editor/ProjectSwitcher.tsx:356](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/ProjectSwitcher.tsx#L356) | A condition decides whether react-dom#createPortal runs |
| 31 | `REACT-DOM-003` | [apps/web/src/components/editor/ProjectSwitcher.tsx:364](https://github.com/Augani/openreel-video/blob/a245e661f4a674e490667861df5f06419abb5d37/apps/web/src/components/editor/ProjectSwitcher.tsx#L364) | Unresolved argument of react-dom#createPortal |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.0 | 0 | 3,439 | 0 | 905 |
| `react` | 19.2.7 | 0 | 3,056 | 28 | 0 |
| `vitest` | 1.6.1 | 0 | 0 | 0 | 2,008 |
| `zod` | 3.25.76, 4.4.3 | 0 | 406 | 0 | 531 |
| `zustand` | 4.5.7 | 0 | 0 | 0 | 182 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 36 |
| `react-dom` | 19.2.7 | 0 | 8 | 3 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `hono` | 4.11.4 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 3.4.18 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6,909** | **31** | **3,662** |

<details>
<summary>Results by rule (50 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 2 | 3 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 53 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 11 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 106 | 5 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 62 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 17 | 10 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 20 | 7 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 567 | 3 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 453 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1,762 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 6 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 2 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 811 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 102 | 0 | 0 |
| [`TLR-003`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/config.js#L17-L24) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 811 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 102 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 811 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 8 | 0 | 94 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 461 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 210 | 0 | 0 |
| [`TLR-013`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L234) | 0 | 20 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 811 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 102 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 6 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 6 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 6 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 6 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 6 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 6 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 315 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1,047 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 102 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 477 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 67 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 3 | 0 | 8 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 1 | 0 | 6 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 2 | 0 | 1 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 5 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 5 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 70 | 0 | 139 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 37 | 0 | 36 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 15 | 0 | 28 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 276 | 0 | 303 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 0 | 0 | 74 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 0 | 0 | 74 |
| [`ZUSTAND-005`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L26-L37) | 0 | 0 | 0 | 2 |
| [`ZUSTAND-006`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react/shallow.ts#L4-L12) | 0 | 0 | 0 | 32 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `hono` 4.11.4 (rules cover 5.x), `tailwindcss` 3.4.18 (rules cover 4.x), `vite` 5.4.21 (rules cover 8.x), `vitest` 1.6.1 (rules cover 5.x), `zod` 3.25.76 (rules cover 4.x), `zustand` 4.5.7 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/user-event` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `jose`, `vitest`, `zod`, so their rules did not run.
- **No rule pack.** 78 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astryxdesign/cli`, `@cloudflare/workers-types`, `@eslint/js`, `@ffmpeg/core`, `@ffmpeg/core-mt`, `@ffmpeg/ffmpeg`, `@ffmpeg/util`, `@huggingface/transformers`, `@imgly/background-removal`, `@mediabunny/aac-encoder`, `@mediapipe/tasks-vision`, `@paper-design/shaders`, `@playwright/test`, `@radix-ui/react-checkbox`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-label`, `@radix-ui/react-menubar`, `@radix-ui/react-popover`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-slider`, `@radix-ui/react-slot`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-toggle-group`, `@radix-ui/react-tooltip`, `@testing-library/jest-dom`, `@types/jsdom`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-syntax-highlighter`, `@types/three`, `@types/uuid`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `assemblyscript`, `autoprefixer`, `brotli-dec-wasm`, `class-variance-authority`, `clsx`, `electron`, `electron-builder`, `electron-updater`, `eslint`, `eslint-plugin-react-hooks`, `fake-indexeddb`, `fast-check`, `framer-motion`, `globals`, `gsap`, `idb`, `idb-keyval`, `jsdom`, `lucide-react`, `mediabunny`, `motion`, `nanoid`, `onnxruntime-web`, `polygon-clipping`, `postcss`, `posthog-js`, `react-markdown`, `react-syntax-highlighter`, `remark-gfm`, `tailwind-merge`, `tailwindcss-animate`, `three`, `tsup`, `typescript`, `uuid`, `wrangler`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Augani/openreel-video.git
cd openreel-video
git checkout a245e661f4a674e490667861df5f06419abb5d37
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
