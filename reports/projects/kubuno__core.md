# kubuno/core

The scan reported no problems. 43 of the 1,170 checks stayed open.

| | |
|---|---|
| Project | [kubuno/core](https://github.com/kubuno/core) |
| Commit | [`eb00df4`](https://github.com/kubuno/core/tree/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,187 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,170 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 910 | The code follows the rule |
| Open | 43 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 217 | The rule does not concern this place or the installed version |
| **Total** | **1,170** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kubuno__core.csv](kubuno__core.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 24 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 19 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **43** | |

<details>
<summary>All 43 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-001` | [web/src/gallery/main.tsx:56](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/gallery/main.tsx#L56) | A condition decides whether react#createElement runs |
| 2 | `REACT-001` | [web/src/gallery/main.tsx:62](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/gallery/main.tsx#L62) | A condition decides whether react#createElement runs |
| 3 | `REACT-001` | [web/src/gallery/main.tsx:62](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/gallery/main.tsx#L62) | A condition decides whether react#createElement runs |
| 4 | `REACT-001` | [web/src/views/controls.tsx:177](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/controls.tsx#L177) | A condition decides whether react#createElement runs |
| 5 | `REACT-001` | [web/src/views/design/placeholder.tsx:30](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/design/placeholder.tsx#L30) | A condition decides whether react#createElement runs |
| 6 | `REACT-001` | [web/src/views/design/placeholder.tsx:33](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/design/placeholder.tsx#L33) | A condition decides whether react#createElement runs |
| 7 | `REACT-001` | [web/src/views/design/surface.tsx:159](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/design/surface.tsx#L159) | A condition decides whether react#createElement runs |
| 8 | `REACT-001` | [web/src/views/design/surface.tsx:592](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/design/surface.tsx#L592) | A condition decides whether react#createElement runs |
| 9 | `REACT-001` | [web/src/views/design/surface.tsx:593](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/design/surface.tsx#L593) | A condition decides whether react#createElement runs |
| 10 | `REACT-001` | [web/src/views/layout.tsx:375](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/layout.tsx#L375) | A condition decides whether react#createElement runs |
| 11 | `REACT-001` | [web/src/views/render.tsx:157](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L157) | A condition decides whether react#createElement runs |
| 12 | `REACT-001` | [web/src/views/render.tsx:423](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L423) | A condition decides whether react#createElement runs |
| 13 | `REACT-001` | [web/src/views/render.tsx:446](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L446) | A condition decides whether react#createElement runs |
| 14 | `REACT-001` | [web/src/views/render.tsx:692](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L692) | A condition decides whether react#createElement runs |
| 15 | `REACT-001` | [web/src/views/render.tsx:694](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L694) | A condition decides whether react#createElement runs |
| 16 | `REACT-001` | [web/src/views/render.tsx:700](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L700) | A condition decides whether react#createElement runs |
| 17 | `REACT-001` | [web/src/views/render.tsx:702](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L702) | A condition decides whether react#createElement runs |
| 18 | `REACT-001` | [web/src/views/render.tsx:704](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L704) | A condition decides whether react#createElement runs |
| 19 | `REACT-001` | [web/src/views/render.tsx:714](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L714) | A condition decides whether react#createElement runs |
| 20 | `REACT-001` | [web/src/views/render.tsx:793](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L793) | A condition decides whether react#createElement runs |
| 21 | `REACT-001` | [web/src/views/render.tsx:963](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L963) | A condition decides whether react#createElement runs |
| 22 | `REACT-001` | [web/src/views/render.tsx:977](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L977) | A condition decides whether react#createElement runs |
| 23 | `REACT-007` | [web/src/gallery/main.tsx:53](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/gallery/main.tsx#L53) | A condition decides whether react#lazy runs |
| 24 | `REACT-013` | [web/src/core/components/ImagePickerDialog.tsx:116](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/components/ImagePickerDialog.tsx#L116) | Unresolved argument of react#useSyncExternalStore |
| 25 | `REACT-013` | [web/src/core/components/ShareDialog.tsx:60](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/components/ShareDialog.tsx#L60) | Unresolved argument of react#useSyncExternalStore |
| 26 | `REACT-013` | [web/src/core/components/ShareDialog.tsx:61](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/components/ShareDialog.tsx#L61) | Unresolved argument of react#useSyncExternalStore |
| 27 | `REACT-013` | [web/src/views/render.tsx:584](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L584) | Unresolved argument of react#useSyncExternalStore |
| 28 | `REACT-013` | [web/src/views/render.tsx:911](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/render.tsx#L911) | Unresolved argument of react#useSyncExternalStore |
| 29 | `REACT-014` | [web/src/core/components/ImagePickerDialog.tsx:116](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/components/ImagePickerDialog.tsx#L116) | Unresolved argument of react#useSyncExternalStore |
| 30 | `REACT-014` | [web/src/core/components/ShareDialog.tsx:60](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/components/ShareDialog.tsx#L60) | Unresolved argument of react#useSyncExternalStore |
| 31 | `REACT-014` | [web/src/core/components/ShareDialog.tsx:61](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/components/ShareDialog.tsx#L61) | Unresolved argument of react#useSyncExternalStore |
| 32 | `REACT-DOM-003` | [web/src/core/shell/menus/AccountButton.tsx:243](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/shell/menus/AccountButton.tsx#L243) | A condition decides whether react-dom#createPortal runs |
| 33 | `TQ-QUERY-006` | [web/src/core/devices/useDevices.ts:97](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/devices/useDevices.ts#L97) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 34 | `TQ-QUERY-006` | [web/src/core/settings/sections/my-data/api.ts:106](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/settings/sections/my-data/api.ts#L106) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 35 | `TQ-QUERY-006` | [web/src/views/controls.tsx:75](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/controls.tsx#L75) | Cannot verify @tanstack/react-query#useQuery queryKey |
| 36 | `TQ-QUERY-012` | [web/src/core/components/ShareDialog.tsx:94](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/components/ShareDialog.tsx#L94) | Cannot verify @tanstack/react-query#useQuery enabled |
| 37 | `TQ-QUERY-012` | [web/src/core/components/ShareDialog.tsx:99](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/components/ShareDialog.tsx#L99) | Cannot verify @tanstack/react-query#useQuery enabled |
| 38 | `TQ-QUERY-012` | [web/src/core/devices/useDevices.ts:24](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/devices/useDevices.ts#L24) | Cannot verify @tanstack/react-query#useQuery enabled |
| 39 | `TQ-QUERY-012` | [web/src/core/devices/useDevices.ts:34](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/devices/useDevices.ts#L34) | Cannot verify @tanstack/react-query#useQuery enabled |
| 40 | `TQ-QUERY-012` | [web/src/core/devices/useDevices.ts:43](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/devices/useDevices.ts#L43) | Cannot verify @tanstack/react-query#useQuery enabled |
| 41 | `TQ-QUERY-012` | [web/src/core/devices/useDevices.ts:51](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/devices/useDevices.ts#L51) | Cannot verify @tanstack/react-query#useQuery enabled |
| 42 | `TQ-QUERY-012` | [web/src/core/settings/sections/pages/SessionsTab.parts.tsx:18](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/core/settings/sections/pages/SessionsTab.parts.tsx#L18) | Cannot verify @tanstack/react-query#useQuery enabled |
| 43 | `TQ-QUERY-012` | [web/src/views/controls.tsx:75](https://github.com/kubuno/core/blob/eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff/web/src/views/controls.tsx#L75) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.2.7 | 0 | 441 | 31 | 0 |
| `@tanstack/react-query` | 5.101.0 | 0 | 189 | 11 | 0 |
| `@testing-library/react` | 16.3.2 | 0 | 99 | 0 | 33 |
| `axios` | 1.17.0 | 0 | 104 | 0 | 23 |
| `react-i18next` | 17.0.8 | 0 | 0 | 0 | 104 |
| `zustand` | 5.0.14 | 0 | 50 | 0 | 0 |
| `@vitejs/plugin-react` | 6.0.2 | 0 | 20 | 0 | 10 |
| `i18next` | 26.3.1 | 0 | 0 | 0 | 25 |
| `vitest` | 4.1.8 | 0 | 0 | 0 | 22 |
| `react-dom` | 19.2.7 | 0 | 5 | 1 | 0 |
| `playwright` | 1.60.0 | 0 | 2 | 0 | 0 |
| `@testing-library/user-event` | 14.6.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.0 | 0 | 0 | 0 | 0 |
| `vite` | 8.0.16 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **910** | **43** | **217** |

<details>
<summary>Results by rule (66 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 12 | 0 | 0 |
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 76 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 8 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 7 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 3 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 8 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 4 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 0 | 0 | 1 |
| [`I18NEXT-003`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/ResourceStore.js#L105-L113) | 0 | 0 | 0 | 3 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 0 | 0 | 0 | 2 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 0 | 0 | 2 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 0 | 0 | 2 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 0 | 0 | 2 |
| [`I18NEXT-015`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L810-L814) | 0 | 0 | 0 | 9 |
| [`I18NEXT-016`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/EventEmitter.js#L17-L24) | 0 | 0 | 0 | 4 |
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |
| [`PLAYWRIGHT-009`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L11323-L11323) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 85 | 22 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 5 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 4 | 1 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 7 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 1 | 5 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 3 | 3 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 109 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 35 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 186 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 1 | 1 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 0 | 1 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 3 |
| [`REACT-I18NEXT-005`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 0 | 0 | 2 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 0 | 0 | 98 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 33 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 33 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 33 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 33 | 0 | 0 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 19 | 3 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 14 | 8 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 2 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 22 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 22 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 5 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 5 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 16 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 4 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 25 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 25 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `i18next` 26.3.1 (rules cover 27.x), `react-i18next` 17.0.8 (rules cover 18.x), `vitest` 4.1.8 (rules cover 5.x).
- **No matching code.** The rules for `@testing-library/user-event`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@tanstack/react-query`, `axios`, `date-fns`, `i18next`, `react`, `react-dom`, `react-i18next`, `vite`, `zustand`, so their rules did not run.
- **No rule pack.** 67 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `@monaco-editor/react`, `@playwright/test`, `@radix-ui/react-avatar`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-separator`, `@radix-ui/react-toast`, `@radix-ui/react-tooltip`, `@react-three/drei`, `@react-three/fiber`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@tiptap/extension-character-count`, `@tiptap/extension-collaboration`, `@tiptap/extension-color`, `@tiptap/extension-highlight`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-task-item`, `@tiptap/extension-task-list`, `@tiptap/extension-text-align`, `@tiptap/extension-text-style`, `@tiptap/extension-typography`, `@tiptap/extension-underline`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/dompurify`, `@types/katex`, `@types/leaflet`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@vitest/coverage-v8`, `@xterm/addon-fit`, `@xterm/addon-web-links`, `@xterm/xterm`, `dictionary-en`, `dictionary-fr`, `dompurify`, `eslint`, `hash-wasm`, `highlight.js`, `jsdom`, `katex`, `kdbxweb`, `leaflet`, `lucide-react`, `maplibre-gl`, `nspell`, `pdfjs-dist`, `perfect-freehand`, `rbush`, `react-markdown`, `react-qr-code`, `react-router-dom`, `rehype-highlight`, `remark-gfm`, `three`, `ts-morph`, `typescript`, `y-protocols`, `yjs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kubuno/core.git
cd core
git checkout eb00df4de08cf7701a6bebe1385d8f0fd4e3a3ff
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
