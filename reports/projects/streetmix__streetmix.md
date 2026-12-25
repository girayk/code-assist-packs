# streetmix/streetmix

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [streetmix/streetmix](https://github.com/streetmix/streetmix) |
| Commit | [`f605490`](https://github.com/streetmix/streetmix/tree/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 584 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,065 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 909 | The code follows the rule |
| Open | 75 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 80 | The rule does not concern this place or the installed version |
| **Total** | **1,065** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [streetmix__streetmix.csv](streetmix__streetmix.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TLR-009`, 1 place

| | |
|---|---|
| Rule | `TLR-009` ([source](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371)) |
| Severity | Warning |
| Library | `@testing-library/react` 16.3.3 |
| Review | Confirmed by reading the code |

**Problem.** waitFor() is re-exported from @testing-library/dom and returns a promise that rejects when the callback never stops throwing; a bare call statement discards both the result and the rejection.

**Fix.** Await the call (await waitFor(() => expect(...).toBe(...))) or handle the returned promise with .then()/.catch().

<details>
<summary>The place</summary>

- [client/src/dialogs/Newsletter/NewsletterDialog.test.tsx:29](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/dialogs/Newsletter/NewsletterDialog.test.tsx#L29)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 67 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| **Total** | **75** | |

<details>
<summary>All 75 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [app.ts:314](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app.ts#L314) | A condition decides whether express#default runs |
| 2 | `EXPRESS-005` | [app.ts:322](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app.ts#L322) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [app.ts:323](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app.ts#L323) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [app.ts:326](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app.ts#L326) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [app.ts:329](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app.ts#L329) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [app.ts:333](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app.ts#L333) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [app.ts:338](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app.ts#L338) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [app/\_\_tests\_\_/api\_routes.test.ts:144](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/__tests__/api_routes.test.ts#L144) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [app/\_\_tests\_\_/service\_routes.test.ts:107](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/__tests__/service_routes.test.ts#L107) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-007` | [app/api\_routes.ts:903](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L903) | Unresolved argument of express#Router |
| 11 | `EXPRESS-007` | [app/authentication.test.ts:31](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/authentication.test.ts#L31) | Unresolved argument of express#default |
| 12 | `EXPRESS-007` | [app/authentication.test.ts:55](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/authentication.test.ts#L55) | Unresolved argument of express#default |
| 13 | `EXPRESS-007` | [app/authentication.test.ts:76](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/authentication.test.ts#L76) | Unresolved argument of express#default |
| 14 | `EXPRESS-007` | [app/authentication.test.ts:93](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/authentication.test.ts#L93) | Unresolved argument of express#default |
| 15 | `EXPRESS-007` | [app/service\_routes.ts:176](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/service_routes.ts#L176) | Unresolved argument of express#Router |
| 16 | `EXPRESS-022` | [app.ts:289](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app.ts#L289) | Unresolved argument of express#default |
| 17 | `EXPRESS-022` | [app/api\_routes.ts:211](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L211) | Unresolved argument of express#Router |
| 18 | `EXPRESS-022` | [app/api\_routes.ts:239](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L239) | Unresolved argument of express#Router |
| 19 | `EXPRESS-022` | [app/api\_routes.ts:264](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L264) | Unresolved argument of express#Router |
| 20 | `EXPRESS-022` | [app/api\_routes.ts:354](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L354) | Unresolved argument of express#Router |
| 21 | `EXPRESS-022` | [app/api\_routes.ts:361](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L361) | Unresolved argument of express#Router |
| 22 | `EXPRESS-022` | [app/api\_routes.ts:362](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L362) | Unresolved argument of express#Router |
| 23 | `EXPRESS-022` | [app/api\_routes.ts:363](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L363) | Unresolved argument of express#Router |
| 24 | `EXPRESS-022` | [app/api\_routes.ts:386](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L386) | Unresolved argument of express#Router |
| 25 | `EXPRESS-022` | [app/api\_routes.ts:463](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L463) | Unresolved argument of express#Router |
| 26 | `EXPRESS-022` | [app/api\_routes.ts:464](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L464) | Unresolved argument of express#Router |
| 27 | `EXPRESS-022` | [app/api\_routes.ts:490](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L490) | Unresolved argument of express#Router |
| 28 | `EXPRESS-022` | [app/api\_routes.ts:696](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L696) | Unresolved argument of express#Router |
| 29 | `EXPRESS-022` | [app/api\_routes.ts:699](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L699) | Unresolved argument of express#Router |
| 30 | `EXPRESS-022` | [app/api\_routes.ts:770](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L770) | Unresolved argument of express#Router |
| 31 | `EXPRESS-022` | [app/api\_routes.ts:776](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L776) | Unresolved argument of express#Router |
| 32 | `EXPRESS-022` | [app/api\_routes.ts:857](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L857) | Unresolved argument of express#Router |
| 33 | `EXPRESS-022` | [app/api\_routes.ts:898](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L898) | Unresolved argument of express#Router |
| 34 | `EXPRESS-022` | [app/api\_routes.ts:899](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/api_routes.ts#L899) | Unresolved argument of express#Router |
| 35 | `EXPRESS-022` | [app/authentication.test.ts:30](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/authentication.test.ts#L30) | Unresolved argument of express#default |
| 36 | `EXPRESS-022` | [app/authentication.test.ts:54](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/authentication.test.ts#L54) | Unresolved argument of express#default |
| 37 | `EXPRESS-022` | [app/authentication.test.ts:75](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/authentication.test.ts#L75) | Unresolved argument of express#default |
| 38 | `EXPRESS-022` | [app/authentication.test.ts:92](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/authentication.test.ts#L92) | Unresolved argument of express#default |
| 39 | `EXPRESS-022` | [app/service\_routes.ts:69](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/service_routes.ts#L69) | Unresolved argument of express#Router |
| 40 | `EXPRESS-022` | [app/service\_routes.ts:98](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/service_routes.ts#L98) | Unresolved argument of express#Router |
| 41 | `EXPRESS-022` | [app/service\_routes.ts:106](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/service_routes.ts#L106) | Unresolved argument of express#Router |
| 42 | `EXPRESS-022` | [app/service\_routes.ts:123](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/service_routes.ts#L123) | Unresolved argument of express#Router |
| 43 | `EXPRESS-022` | [app/service\_routes.ts:135](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/service_routes.ts#L135) | Unresolved argument of express#Router |
| 44 | `EXPRESS-022` | [app/service\_routes.ts:163](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/service_routes.ts#L163) | Unresolved argument of express#Router |
| 45 | `REACT-DOM-003` | [client/src/ui/FloatingPanels/FloatingPanel.tsx:142](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/ui/FloatingPanels/FloatingPanel.tsx#L142) | A condition decides whether react-dom#createPortal runs |
| 46 | `RTK-009` | [client/src/store/slices/app.ts:28](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/app.ts#L28) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 47 | `RTK-009` | [client/src/store/slices/coastmix.ts:13](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/coastmix.ts#L13) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 48 | `RTK-009` | [client/src/store/slices/debug.ts:18](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/debug.ts#L18) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 49 | `RTK-009` | [client/src/store/slices/dialogs.ts:17](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/dialogs.ts#L17) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 50 | `RTK-009` | [client/src/store/slices/errors.ts:14](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/errors.ts#L14) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 51 | `RTK-009` | [client/src/store/slices/flags.ts:29](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/flags.ts#L29) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 52 | `RTK-009` | [client/src/store/slices/gallery.ts:28](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/gallery.ts#L28) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 53 | `RTK-009` | [client/src/store/slices/history.ts:29](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/history.ts#L29) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 54 | `RTK-009` | [client/src/store/slices/infoBubble.ts:18](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/infoBubble.ts#L18) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 55 | `RTK-009` | [client/src/store/slices/locale.ts:64](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/locale.ts#L64) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 56 | `RTK-009` | [client/src/store/slices/map.ts:24](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/map.ts#L24) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 57 | `RTK-009` | [client/src/store/slices/menus.ts:12](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/menus.ts#L12) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 58 | `RTK-009` | [client/src/store/slices/settings.ts:48](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/settings.ts#L48) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 59 | `RTK-009` | [client/src/store/slices/street.ts:56](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/street.ts#L56) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 60 | `RTK-009` | [client/src/store/slices/system.ts:21](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/system.ts#L21) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 61 | `RTK-009` | [client/src/store/slices/toasts.ts:32](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/toasts.ts#L32) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 62 | `RTK-009` | [client/src/store/slices/ui.ts:44](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/ui.ts#L44) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 63 | `RTK-009` | [client/src/store/slices/user.ts:30](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/user.ts#L30) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 64 | `RTK-009` | [client/src/store/slices/warnings.ts:14](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/slices/warnings.ts#L14) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 65 | `RTK-016` | [client/src/store/services/api.ts:10](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/src/store/services/api.ts#L10) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |
| 66 | `SEQUELIZE-005` | [app/db/db.ts:13](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/db/db.ts#L13) | A condition decides whether sequelize#Sequelize runs |
| 67 | `SEQUELIZE-005` | [app/db/db.ts:15](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/db/db.ts#L15) | A condition decides whether sequelize#Sequelize runs |
| 68 | `SEQUELIZE-009` | [app/db/db.ts:13](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/db/db.ts#L13) | A condition decides whether sequelize#Sequelize runs |
| 69 | `SEQUELIZE-009` | [app/db/db.ts:15](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/db/db.ts#L15) | A condition decides whether sequelize#Sequelize runs |
| 70 | `SEQUELIZE-010` | [app/db/db.ts:13](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/db/db.ts#L13) | A condition decides whether sequelize#Sequelize runs |
| 71 | `SEQUELIZE-010` | [app/db/db.ts:15](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/db/db.ts#L15) | A condition decides whether sequelize#Sequelize runs |
| 72 | `SUPERTEST-007` | [app/resources/v1/\_\_tests\_\_/translate.test.ts:47](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/app/resources/v1/__tests__/translate.test.ts#L47) | Unresolved argument of supertest#default |
| 73 | `TLR-005` | [client/test/helpers/render.tsx:65](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/test/helpers/render.tsx#L65) | Cannot verify @testing-library/react#render onUncaughtError |
| 74 | `TLR-007` | [client/test/helpers/render.tsx:65](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/test/helpers/render.tsx#L65) | Cannot verify @testing-library/react#render legacyRoot |
| 75 | `TLR-014` | [client/test/helpers/render.tsx:65](https://github.com/streetmix/streetmix/blob/f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7/client/test/helpers/render.tsx#L65) | Cannot verify @testing-library/react#render container, baseElement, legacyRoot, onCaughtError, onUncaughtError, onRecoverableError, queries, hydrate, wrapper, r |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/user-event` | 14.6.10 | 0 | 287 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 180 | 1 | 0 |
| `react` | 19.3.1 | 0 | 170 | 0 | 0 |
| `express` | 5.3.0 | 0 | 53 | 44 | 10 |
| `@reduxjs/toolkit` | 2.14.0 | 0 | 82 | 20 | 0 |
| `@testing-library/react` | 16.3.3 | 1 | 57 | 3 | 13 |
| `cors` | 2.8.6 | 0 | 1 | 0 | 32 |
| `axios` | 1.21.1 | 0 | 19 | 0 | 9 |
| `vitest` | 5.1.0 | 0 | 21 | 0 | 0 |
| `helmet` | 8.3.0 | 0 | 0 | 0 | 15 |
| `zod` | 4.6.7 | 0 | 15 | 0 | 0 |
| `passport` | 0.7.0 | 0 | 12 | 0 | 0 |
| `sequelize` | 6.37.8 | 0 | 3 | 6 | 1 |
| `react-hook-form` | 7.92.0 | 0 | 5 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.8 | 0 | 1 | 0 | 0 |
| `date-fns` | 4.4.0 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **909** | **75** | **80** |

<details>
<summary>Results by rule (112 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 4 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 4 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 3 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 4 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 0 | 1 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 3 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 4 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 3 |
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 16 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 16 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 4 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 16 | 9 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 6 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 4 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 32 | 29 | 0 |
| [`HELMET-001`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/package.json#L31-L33) | 0 | 0 | 0 | 1 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 0 | 0 | 1 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 0 | 0 | 1 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 0 | 0 | 1 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 0 | 0 | 1 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 0 | 0 | 1 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 0 | 0 | 1 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 0 | 0 | 1 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 0 | 0 | 1 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 0 | 0 | 1 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 0 | 0 | 1 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 0 | 0 | 1 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 0 | 0 | 1 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 0 | 0 | 1 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 0 | 0 | 1 |
| [`PASSPORT-001`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/package.json#L50-L52) | 0 | 1 | 0 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 4 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 2 | 0 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 4 | 0 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 5 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 65 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 88 | 0 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 1 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 1 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 1 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 1 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 1 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 2 | 0 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 2 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 2 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 19 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 19 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 19 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 19 | 0 | 0 |
| [`RTK-011`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L533-L591) | 0 | 7 | 0 | 0 |
| [`RTK-012`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createAsyncThunk.ts#L693-L728) | 0 | 7 | 0 | 0 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 1 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 2 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 2 | 0 | 0 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 1 | 0 |
| [`SEQUELIZE-001`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/package.json#L41-L43) | 0 | 1 | 0 | 0 |
| [`SEQUELIZE-004`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1178-L1189) | 0 | 0 | 0 | 1 |
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-006`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L1050-L1061) | 0 | 2 | 0 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 0 | 2 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 0 | 2 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 47 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 85 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 47 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 12 | 0 | 1 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 12 | 1 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 1 | 12 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 1 | 21 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 12 | 1 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 71 | 0 | 0 |
| [`TLUE-002`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 2 | 0 | 0 |
| [`TLUE-003`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 2 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 69 | 0 | 0 |
| [`TLUE-009`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L43-L104) | 0 | 4 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 34 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 10 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-013`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/keyboard/index.ts#L13-L14) | 0 | 5 | 0 | 0 |
| [`TLUE-020`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L4-L6) | 0 | 6 | 0 | 0 |
| [`TLUE-021`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/hover.ts#L8-L11) | 0 | 2 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 3 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 16 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 16 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 8 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 23 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 3 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 17 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`ZOD-023`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 6 | 0 | 0 |
| [`ZOD-025`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L2928-L2937) | 0 | 6 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `helmet` 8.3.0 (rules cover 9.x).
- **No matching code.** The rules for `date-fns` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 151 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@argos-ci/cli`, `@argos-ci/playwright`, `@auth0/auth0-auth-js`, `@commitlint/cli`, `@commitlint/config-conventional`, `@docusaurus/core`, `@docusaurus/preset-classic`, `@eslint/js`, `@faker-js/faker`, `@floating-ui/react`, `@fontsource-variable/manrope`, `@fontsource-variable/overpass`, `@fontsource-variable/rubik`, `@fontsource/geist-sans`, `@mdx-js/react`, `@modyfi/vite-plugin-yaml`, `@napi-rs/canvas`, `@parcel/transformer-yaml`, `@playwright/test`, `@radix-ui/react-accessible-icon`, `@radix-ui/react-direction`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-menubar`, `@radix-ui/react-popover`, `@radix-ui/react-radio-group`, `@radix-ui/react-slider`, `@radix-ui/react-switch`, `@sentry/browser`, `@sentry/cli`, `@svgforge/svgforge`, `@svgr/webpack`, `@tabler/icons-react`, `@testing-library/dom`, `@testing-library/jest-dom`, `@transifex/api`, `@types/auth0-js`, `@types/compression`, `@types/cookie-parser`, `@types/cookie-session`, `@types/cors`, `@types/file-saver`, `@types/hbs`, `@types/js-cookie`, `@types/js-yaml`, `@types/leaflet`, `@types/papaparse`, `@types/passport`, `@types/passport-oauth2`, `@types/react`, `@types/react-dom`, `@types/react-transition-group`, `@types/seedrandom`, `@types/supertest`, `@types/vinyl`, `@types/webpack-env`, `@typescript/native`, `@userback/widget`, `@vitest/coverage-v8`, `auth0-js`, `autoprefixer`, `axios-mock-adapter`, `axios-retry`, `body-parser`, `cheerio`, `cloudinary`, `clsx`, `compression`, `concurrently`, `cookie-session`, `copy-to-clipboard`, `cypress`, `decimal.js`, `deepmerge`, `downshift`, `downshift-pelias`, `es-toolkit`, `eslint`, `eslint-import-resolver-typescript`, `eslint-plugin-cypress`, `eslint-plugin-formatjs`, `eslint-plugin-import-x`, `eslint-plugin-n`, `eslint-plugin-promise`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `express-jwt`, `file-loader`, `file-saver`, `glob`, `globals`, `happy-dom`, `hbs`, `husky`, `intl-messageformat`, `js-cookie`, `js-yaml`, `jsondiffpatch`, `just-clone`, `jwks-rsa`, `jwt-decode`, `leaflet`, `lint-staged`, `msw`, `nanoid`, `newrelic`, `nodemon`, `papaparse`, `parcel`, `passport-oauth2`, `passport-patreon`, `pelias-js`, `postcss`, `postcss-nesting`, `prettier`, `prism-react-renderer`, `rdndmb-html5-to-touch`, `react-dnd`, `react-dnd-html5-backend`, `react-dnd-multi-backend`, `react-dnd-test-backend`, `react-dnd-touch-backend`, `react-draggable`, `react-icons`, `react-intl`, `react-leaflet`, `react-markdown`, `react-redux`, `react-shepherd`, `react-spring`, `react-transition-group`, `rehype-external-links`, `remark-smartypants`, `seedrandom`, `sequelize-cli`, `sequelize-mock`, `shifty`, `slugify`, `stylelint`, `stylelint-config-standard`, `stylelint-prettier`, `swagger-jsdoc`, `swagger-ui-express`, `tsx`, `typescript`, `typescript-eslint`, `url-loader`, `vinyl`, `vitest-canvas-mock`, `vitest-localstorage-mock`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/streetmix/streetmix.git
cd streetmix
git checkout f605490c4120ff51f64fc4aa7a0f8d510b7f9aa7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
