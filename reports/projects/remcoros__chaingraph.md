# remcoros/chaingraph

The scan reported no problems. 40 of the 1,952 checks stayed open.

| | |
|---|---|
| Project | [remcoros/chaingraph](https://github.com/remcoros/chaingraph) |
| Commit | [`42d44ef`](https://github.com/remcoros/chaingraph/tree/42d44efbb655d617c802a3a5c3a79fe3fa88fa05) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 587 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,952 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1,737 | The code follows the rule |
| Open | 40 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 175 | The rule does not concern this place or the installed version |
| **Total** | **1,952** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [remcoros__chaingraph.csv](remcoros__chaingraph.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 30 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **40** | |

<details>
<summary>All 40 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [server/app.ts:208](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/server/app.ts#L208) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-005` | [server/app.ts:84](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/server/app.ts#L84) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [server/app.ts:207](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/server/app.ts#L207) | A condition decides whether express#default runs |
| 4 | `EXPRESS-007` | [server/app.ts:44](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/server/app.ts#L44) | A condition decides whether express#default runs |
| 5 | `EXPRESS-007` | [server/app.ts:125](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/server/app.ts#L125) | Unresolved argument of express#default |
| 6 | `EXPRESS-007` | [server/app.ts:193](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/server/app.ts#L193) | A condition decides whether express#default runs |
| 7 | `EXPRESS-014` | [server/app.ts:224](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/server/app.ts#L224) | A condition decides whether express#default runs |
| 8 | `EXPRESS-019` | [server/app.ts:208](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/server/app.ts#L208) | A condition decides whether express#default.static runs |
| 9 | `EXPRESS-021` | [server/app.ts:224](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/server/app.ts#L224) | A condition decides whether express#default runs |
| 10 | `EXPRESS-022` | [server/app.ts:223](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/server/app.ts#L223) | A condition decides whether express#default runs |
| 11 | `REACT-013` | [src/App/Workspace/Wallets/WalletUtxos/useWalletUtxos.test.ts:62](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Wallets/WalletUtxos/useWalletUtxos.test.ts#L62) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-013` | [src/App/Workspace/Workbenches/Wallet/useWalletActivity.test.tsx:168](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Wallet/useWalletActivity.test.tsx#L168) | Unresolved argument of react#useSyncExternalStore |
| 13 | `REACT-013` | [src/App/Workspace/Workbenches/Wallet/useWalletCounterparties.ts:21](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Wallet/useWalletCounterparties.ts#L21) | Unresolved argument of react#useSyncExternalStore |
| 14 | `REACT-013` | [src/App/Workspace/Workbenches/Wallet/useWalletNavigation.ts:384](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Wallet/useWalletNavigation.ts#L384) | Unresolved argument of react#useSyncExternalStore |
| 15 | `REACT-013` | [src/App/Workspace/useWorkspaces.ts:5](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/useWorkspaces.ts#L5) | Unresolved argument of react#useSyncExternalStore |
| 16 | `REACT-014` | [src/App/Workspace/Wallets/WalletUtxos/useWalletUtxos.test.ts:62](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Wallets/WalletUtxos/useWalletUtxos.test.ts#L62) | Unresolved argument of react#useSyncExternalStore |
| 17 | `REACT-014` | [src/App/Workspace/Workbenches/Wallet/useWalletActivity.test.tsx:168](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Wallet/useWalletActivity.test.tsx#L168) | Unresolved argument of react#useSyncExternalStore |
| 18 | `REACT-014` | [src/App/Workspace/Workbenches/Wallet/useWalletCounterparties.ts:21](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Wallet/useWalletCounterparties.ts#L21) | Unresolved argument of react#useSyncExternalStore |
| 19 | `REACT-014` | [src/App/Workspace/Workbenches/Wallet/useWalletNavigation.ts:384](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Wallet/useWalletNavigation.ts#L384) | Unresolved argument of react#useSyncExternalStore |
| 20 | `REACT-014` | [src/App/Workspace/useWorkspaces.ts:5](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/useWorkspaces.ts#L5) | Unresolved argument of react#useSyncExternalStore |
| 21 | `REACT-DOM-003` | [src/App/Controls/Display/WalletHelp.tsx:116](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Controls/Display/WalletHelp.tsx#L116) | A condition decides whether react-dom#createPortal runs |
| 22 | `REACT-DOM-003` | [src/App/Workspace/Selection/VisibilityActions.tsx:79](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Selection/VisibilityActions.tsx#L79) | A condition decides whether react-dom#createPortal runs |
| 23 | `VITEST-002` | [src/App/Controls/Display/WalletHelp.test.tsx:8](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Controls/Display/WalletHelp.test.tsx#L8) | Unresolved argument of vitest#afterEach |
| 24 | `VITEST-002` | [src/App/Controls/Metadata/MetadataEditors.test.tsx:12](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Controls/Metadata/MetadataEditors.test.tsx#L12) | Unresolved argument of vitest#afterEach |
| 25 | `VITEST-002` | [src/App/Controls/useDialogFocus.test.tsx:6](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Controls/useDialogFocus.test.tsx#L6) | Unresolved argument of vitest#afterEach |
| 26 | `VITEST-002` | [src/App/Examples/WorkspaceTemplateCards.test.tsx:7](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Examples/WorkspaceTemplateCards.test.tsx#L7) | Unresolved argument of vitest#afterEach |
| 27 | `VITEST-002` | [src/App/Workspace/Annotations/LabelTransferReview.test.tsx:18](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Annotations/LabelTransferReview.test.tsx#L18) | Unresolved argument of vitest#afterEach |
| 28 | `VITEST-002` | [src/App/Workspace/Workbenches/Graph/EntitiesPanel/EntityBrowser.test.tsx:13](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Graph/EntitiesPanel/EntityBrowser.test.tsx#L13) | Unresolved argument of vitest#afterEach |
| 29 | `VITEST-002` | [src/App/Workspace/Workbenches/Graph/Filters/GraphFilterControls.test.tsx:6](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Graph/Filters/GraphFilterControls.test.tsx#L6) | Unresolved argument of vitest#afterEach |
| 30 | `VITEST-002` | [src/App/Workspace/Workbenches/Graph/GraphContextToolbar.test.tsx:7](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Graph/GraphContextToolbar.test.tsx#L7) | Unresolved argument of vitest#afterEach |
| 31 | `VITEST-002` | [src/App/Workspace/Workbenches/Graph/Navigation/useGraphLookup.test.tsx:15](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Graph/Navigation/useGraphLookup.test.tsx#L15) | Unresolved argument of vitest#afterEach |
| 32 | `VITEST-002` | [src/App/Workspace/Workbenches/Graph/TagsPanel/TagsPanel.test.tsx:15](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Graph/TagsPanel/TagsPanel.test.tsx#L15) | Unresolved argument of vitest#afterEach |
| 33 | `VITEST-002` | [src/App/Workspace/Workbenches/Graph/useGraphPanels.test.ts:8](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Graph/useGraphPanels.test.ts#L8) | Unresolved argument of vitest#afterEach |
| 34 | `VITEST-002` | [src/App/Workspace/Workbenches/Graph/useGraphProjection.test.tsx:10](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Graph/useGraphProjection.test.tsx#L10) | Unresolved argument of vitest#afterEach |
| 35 | `VITEST-002` | [src/App/Workspace/Workbenches/Wallet/Review/WalletItemDetail.test.tsx:13](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Wallet/Review/WalletItemDetail.test.tsx#L13) | Unresolved argument of vitest#afterEach |
| 36 | `VITEST-002` | [src/App/Workspace/Workbenches/Wallet/WalletOverview.test.ts:10](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Wallet/WalletOverview.test.ts#L10) | Unresolved argument of vitest#afterEach |
| 37 | `VITEST-002` | [src/App/Workspace/Workbenches/Wallet/useWalletNavigation.test.tsx:13](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/Workbenches/Wallet/useWalletNavigation.test.tsx#L13) | Unresolved argument of vitest#afterEach |
| 38 | `VITEST-002` | [src/App/Workspace/useWorkspaceOperation.test.ts:7](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/useWorkspaceOperation.test.ts#L7) | Unresolved argument of vitest#afterEach |
| 39 | `VITEST-002` | [src/App/Workspace/useWorkspaceOperation.test.tsx:8](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/App/Workspace/useWorkspaceOperation.test.tsx#L8) | Unresolved argument of vitest#afterEach |
| 40 | `ZOD-031` | [src/Core/ChainData/api.ts:904](https://github.com/remcoros/chaingraph/blob/42d44efbb655d617c802a3a5c3a79fe3fa88fa05/src/Core/ChainData/api.ts#L904) | Unresolved argument of zod#z.array |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 565 | 0 | 168 |
| `react` | 19.3.0 | 0 | 630 | 10 | 0 |
| `zod` | 4.6.5 | 0 | 335 | 1 | 0 |
| `vitest` | 5.0.3 | 0 | 181 | 17 | 0 |
| `express` | 5.2.1 | 0 | 12 | 10 | 5 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 9 | 0 | 2 |
| `react-dom` | 19.3.0 | 0 | 4 | 2 | 0 |
| `vite` | 8.3.5 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1,737** | **40** | **175** |

<details>
<summary>Results by rule (58 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 2 | 3 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 5 | 3 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 3 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 54 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 4 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 5 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 5 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 118 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 147 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 292 | 0 | 0 |
| [`REACT-022`](https://react.dev/reference/react/useEffectEvent.md) | 0 | 11 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 2 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 2 | 2 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 156 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 17 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 156 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 17 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 156 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 5 | 0 | 12 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 35 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 5 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 156 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 17 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 65 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 79 | 17 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 4 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 14 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 18 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 9 | 0 | 0 |
| [`ZOD-015`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1785-L1794) | 0 | 7 | 0 | 0 |
| [`ZOD-017`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1923-L1946) | 0 | 11 | 0 | 0 |
| [`ZOD-019`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1843-L1857) | 0 | 1 | 0 | 0 |
| [`ZOD-021`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/schemas.ts#L2516) | 0 | 1 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 57 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 44 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 44 | 1 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 161 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`3d-force-graph`, `@fontsource-variable/manrope`, `@fontsource/ibm-plex-mono`, `@noble/curves`, `@noble/hashes`, `@playwright/test`, `@scure/base`, `@scure/bip32`, `@testing-library/dom`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `bitcoinjs-lib`, `d3-force-3d`, `dotenv`, `esbuild`, `jsdom`, `lucide-react`, `oxc-transform-react`, `oxlint`, `prettier`, `three`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/remcoros/chaingraph.git
cd chaingraph
git checkout 42d44efbb655d617c802a3a5c3a79fe3fa88fa05
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
