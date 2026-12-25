# MyRSI-org/open-myrsi-org

The scan reported no problems. 55 of the 4,637 checks stayed open.

| | |
|---|---|
| Project | [MyRSI-org/open-myrsi-org](https://github.com/MyRSI-org/open-myrsi-org) |
| Commit | [`9a92582`](https://github.com/MyRSI-org/open-myrsi-org/tree/9a92582b6e738045169dca9d7f83807ac3416910) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,044 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 4,637 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4,491 | The code follows the rule |
| Open | 55 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 91 | The rule does not concern this place or the installed version |
| **Total** | **4,637** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [MyRSI-org__open-myrsi-org.csv.gz](MyRSI-org__open-myrsi-org.csv.gz).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 35 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 20 | It is added in a way that the source does not show completely. |
| **Total** | **55** | |

<details>
<summary>All 55 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [server.ts:540](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L540) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-007` | [server.ts:571](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L571) | A condition decides whether express#default runs |
| 3 | `EXPRESS-007` | [server.ts:625](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L625) | A condition decides whether express#default runs |
| 4 | `EXPRESS-007` | [server.ts:658](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L658) | A condition decides whether express#default runs |
| 5 | `EXPRESS-007` | [server.ts:762](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L762) | A condition decides whether express#default runs |
| 6 | `EXPRESS-007` | [server.ts:768](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L768) | A condition decides whether express#default runs |
| 7 | `EXPRESS-007` | [server.ts:774](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L774) | A condition decides whether express#default runs |
| 8 | `EXPRESS-007` | [server.ts:782](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L782) | A condition decides whether express#default runs |
| 9 | `EXPRESS-007` | [server.ts:797](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L797) | A condition decides whether express#default runs |
| 10 | `EXPRESS-007` | [server.ts:814](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L814) | A condition decides whether express#default runs |
| 11 | `EXPRESS-007` | [server.ts:884](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L884) | A condition decides whether express#default runs |
| 12 | `EXPRESS-007` | [server.ts:913](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L913) | A condition decides whether express#default runs |
| 13 | `EXPRESS-007` | [server.ts:946](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L946) | A condition decides whether express#default runs |
| 14 | `EXPRESS-007` | [server.ts:950](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L950) | A condition decides whether express#default runs |
| 15 | `EXPRESS-007` | [server.ts:970](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L970) | A condition decides whether express#default runs |
| 16 | `EXPRESS-007` | [server.ts:1000](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1000) | A condition decides whether express#default runs |
| 17 | `EXPRESS-007` | [server.ts:1219](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1219) | Unresolved argument of express#default |
| 18 | `EXPRESS-007` | [server.ts:1222](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1222) | A condition decides whether express#default runs |
| 19 | `EXPRESS-007` | [server.ts:1251](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1251) | A condition decides whether express#default runs |
| 20 | `EXPRESS-014` | [server.ts:1274](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1274) | Unresolved argument of express#default |
| 21 | `EXPRESS-021` | [server.ts:1274](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1274) | Unresolved argument of express#default |
| 22 | `EXPRESS-022` | [server.ts:566](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L566) | Unresolved argument of express#default |
| 23 | `EXPRESS-022` | [server.ts:905](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L905) | Unresolved argument of express#default |
| 24 | `EXPRESS-022` | [server.ts:932](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L932) | Unresolved argument of express#default |
| 25 | `EXPRESS-022` | [server.ts:953](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L953) | Unresolved argument of express#default |
| 26 | `EXPRESS-022` | [server.ts:976](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L976) | Unresolved argument of express#default |
| 27 | `EXPRESS-022` | [server.ts:1021](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1021) | Unresolved argument of express#default |
| 28 | `EXPRESS-022` | [server.ts:1030](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1030) | Unresolved argument of express#default |
| 29 | `EXPRESS-022` | [server.ts:1039](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1039) | Unresolved argument of express#default |
| 30 | `EXPRESS-022` | [server.ts:1047](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1047) | Unresolved argument of express#default |
| 31 | `EXPRESS-022` | [server.ts:1056](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1056) | Unresolved argument of express#default |
| 32 | `EXPRESS-022` | [server.ts:1077](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1077) | Unresolved argument of express#default |
| 33 | `EXPRESS-022` | [server.ts:1086](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1086) | Unresolved argument of express#default |
| 34 | `EXPRESS-022` | [server.ts:1095](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1095) | Unresolved argument of express#default |
| 35 | `EXPRESS-022` | [server.ts:1107](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1107) | Unresolved argument of express#default |
| 36 | `EXPRESS-022` | [server.ts:1118](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1118) | Unresolved argument of express#default |
| 37 | `EXPRESS-022` | [server.ts:1208](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/server.ts#L1208) | Unresolved argument of express#default |
| 38 | `REACT-DOM-003` | [components/views/admin/IntelligenceManagementTab.tsx:478](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/components/views/admin/IntelligenceManagementTab.tsx#L478) | A condition decides whether react-dom#createPortal runs |
| 39 | `REACT-DOM-003` | [components/views/operations/DashboardView.tsx:410](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/components/views/operations/DashboardView.tsx#L410) | A condition decides whether react-dom#createPortal runs |
| 40 | `REACT-DOM-003` | [components/views/operations/OperationDetailView.tsx:779](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/components/views/operations/OperationDetailView.tsx#L779) | A condition decides whether react-dom#createPortal runs |
| 41 | `SUPABASE-002` | [api/index.ts:33](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/api/index.ts#L33) | Unresolved argument of @supabase/supabase-js#createClient |
| 42 | `SUPABASE-002` | [api/sw.ts:7](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/api/sw.ts#L7) | Unresolved argument of @supabase/supabase-js#createClient |
| 43 | `SUPABASE-002` | [lib/supabaseClient.ts:9](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/lib/supabaseClient.ts#L9) | Unresolved argument of @supabase/supabase-js#createClient |
| 44 | `SUPABASE-002` | [lib/supabaseServer.ts:35](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/lib/supabaseServer.ts#L35) | Unresolved argument of @supabase/supabase-js#createClient |
| 45 | `SUPABASE-002` | [tests/rlsCrossOrg.test.ts:55](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/tests/rlsCrossOrg.test.ts#L55) | Unresolved argument of @supabase/supabase-js#createClient |
| 46 | `SUPABASE-003` | [api/index.ts:33](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/api/index.ts#L33) | Unresolved argument of @supabase/supabase-js#createClient |
| 47 | `SUPABASE-003` | [api/sw.ts:7](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/api/sw.ts#L7) | Unresolved argument of @supabase/supabase-js#createClient |
| 48 | `SUPABASE-003` | [lib/supabaseClient.ts:9](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/lib/supabaseClient.ts#L9) | Unresolved argument of @supabase/supabase-js#createClient |
| 49 | `SUPABASE-003` | [lib/supabaseServer.ts:35](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/lib/supabaseServer.ts#L35) | Unresolved argument of @supabase/supabase-js#createClient |
| 50 | `SUPABASE-003` | [tests/rlsCrossOrg.test.ts:55](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/tests/rlsCrossOrg.test.ts#L55) | Unresolved argument of @supabase/supabase-js#createClient |
| 51 | `TLR-001` | [tests/academyMenuGating.test.tsx:29](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/tests/academyMenuGating.test.tsx#L29) | Unresolved argument of @testing-library/react#render |
| 52 | `TLR-005` | [tests/academyMenuGating.test.tsx:29](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/tests/academyMenuGating.test.tsx#L29) | Cannot verify @testing-library/react#render onUncaughtError |
| 53 | `TLR-007` | [tests/academyMenuGating.test.tsx:29](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/tests/academyMenuGating.test.tsx#L29) | Cannot verify @testing-library/react#render legacyRoot |
| 54 | `TLR-014` | [tests/academyMenuGating.test.tsx:29](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/tests/academyMenuGating.test.tsx#L29) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |
| 55 | `VITE-007` | [vite.config.ts:22](https://github.com/MyRSI-org/open-myrsi-org/blob/9a92582b6e738045169dca9d7f83807ac3416910/vite.config.ts#L22) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 2,156 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 1,967 | 0 | 0 |
| `@testing-library/react` | 16.3.3 | 0 | 294 | 4 | 78 |
| `express` | 5.3.0 | 0 | 54 | 37 | 12 |
| `@supabase/supabase-js` | 2.120.0 | 0 | 6 | 10 | 0 |
| `react-dom` | 19.3.1 | 0 | 6 | 3 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 6 | 0 | 1 |
| `vite` | 8.4.1 | 0 | 2 | 1 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4,491** | **55** | **91** |

<details>
<summary>Results by rule (53 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 9 | 1 | 8 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 23 | 18 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 6 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 2 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 11 | 16 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 14 | 0 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 22 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 48 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 334 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 389 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1,345 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 5 | 3 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 5 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 5 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 5 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 73 | 1 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 5 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 73 | 1 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 5 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 73 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 5 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 58 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 73 | 1 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 5 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 61 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 545 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 271 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1,003 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 86 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 46 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint-react/eslint-plugin`, `@eslint/js`, `@google/genai`, `@tailwindcss/vite`, `@tiptap/core`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-table`, `@tiptap/extension-table-cell`, `@tiptap/extension-table-header`, `@tiptap/extension-table-row`, `@tiptap/extension-text-align`, `@tiptap/extension-underline`, `@tiptap/extension-youtube`, `@tiptap/pm`, `@tiptap/react`, `@tiptap/starter-kit`, `@types/compression`, `@types/express`, `@types/node`, `@types/react`, `@types/web-push`, `@vitest/coverage-v8`, `compression`, `dompurify`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-unused-imports`, `express-rate-limit`, `globals`, `html-react-parser`, `jsdom`, `konva`, `livekit-client`, `livekit-server-sdk`, `node-cron`, `postcss`, `react-konva`, `recharts`, `sharp`, `typescript`, `typescript-eslint`, `undici`, `web-push`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/MyRSI-org/open-myrsi-org.git
cd open-myrsi-org
git checkout 9a92582b6e738045169dca9d7f83807ac3416910
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
