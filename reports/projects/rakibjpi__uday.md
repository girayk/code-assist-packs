# rakibjpi/uday

The scan reported 6 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [rakibjpi/uday](https://github.com/rakibjpi/uday) |
| Commit | [`b851801`](https://github.com/rakibjpi/uday/tree/b851801e4e84ce4dc011043594e2805b9b3c34ba) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 860 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 2,907 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 6 | Code Assist found that the code breaks the rule |
| Passed | 2,298 | The code follows the rule |
| Open | 77 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 526 | The rule does not concern this place or the installed version |
| **Total** | **2,907** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rakibjpi__uday.csv.gz](rakibjpi__uday.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `TLUE-008`, 5 places

| | |
|---|---|
| Rule | `TLUE-008` ([source](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98)) |
| Severity | Warning |
| Library | `@testing-library/user-event` 14.6.1 |
| Review | Confirmed by reading the code |

**Problem.** Direct user-event APIs return a Promise, so an unawaited statement drops the interaction result and any rejection.

**Fix.** Await or return the call, or chain .then/.catch that handles a rejection. void or an assignment that is never awaited leaves the rejection unhandled.

<details>
<summary>All 5 places</summary>

- [.agents/react-router-main/packages/react-router/\_\_tests\_\_/dom/ssr/meta-test.tsx:405](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/__tests__/dom/ssr/meta-test.tsx#L405)
- [.agents/react-router-main/packages/react-router/\_\_tests\_\_/dom/stub-test.tsx:177](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/__tests__/dom/stub-test.tsx#L177)
- [.agents/react-router-main/packages/react-router/\_\_tests\_\_/dom/stub-test.tsx:203](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/__tests__/dom/stub-test.tsx#L203)
- [.agents/react-router-main/packages/react-router/\_\_tests\_\_/dom/stub-test.tsx:275](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/__tests__/dom/stub-test.tsx#L275)
- [.agents/react-router-main/packages/react-router/\_\_tests\_\_/dom/stub-test.tsx:278](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/__tests__/dom/stub-test.tsx#L278)

</details>

### 2. Warning: `REACT-DOM-004`, 1 place

| | |
|---|---|
| Rule | `REACT-DOM-004` ([source](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315)) |
| Severity | Warning, because this version of the library was not reviewed for the rule |
| Library | `react-dom` 19.2.7 |
| Review | Confirmed by reading the code |

**Problem.** React 19 removed render from react-dom.

**Fix.** Create a root with createRoot from react-dom/client and call root.render.

<details>
<summary>The place</summary>

- [.agents/react-router-main/packages/react-router/\_\_tests\_\_/utils/renderStrict.tsx:18](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/__tests__/utils/renderStrict.tsx#L18)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 43 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 34 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **77** | |

<details>
<summary>All 77 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PRISMA-011` | [app/utils/db.server.ts:10](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/app/utils/db.server.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 2 | `PRISMA-012` | [app/utils/db.server.ts:10](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/app/utils/db.server.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 3 | `PRISMA-015` | [app/utils/db.server.ts:10](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/app/utils/db.server.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 4 | `PRISMA-016` | [app/utils/db.server.ts:10](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/app/utils/db.server.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 5 | `PRISMA-017` | [app/utils/db.server.ts:10](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/app/utils/db.server.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 6 | `PRISMA-018` | [app/utils/db.server.ts:10](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/app/utils/db.server.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 7 | `PRISMA-019` | [app/utils/db.server.ts:10](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/app/utils/db.server.ts#L10) | A condition decides whether @prisma/client#PrismaClient runs |
| 8 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/router/utils.ts:926](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/router/utils.ts#L926) | A condition decides whether react#createElement runs |
| 9 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/router/utils.ts:942](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/router/utils.ts#L942) | A condition decides whether react#createElement runs |
| 10 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/router/utils.ts:958](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/router/utils.ts#L958) | A condition decides whether react#createElement runs |
| 11 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:157](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L157) | A condition decides whether react#createElement runs |
| 12 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:158](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L158) | A condition decides whether react#createElement runs |
| 13 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1245](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1245) | A condition decides whether react#createElement runs |
| 14 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1249](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1249) | A condition decides whether react#createElement runs |
| 15 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1250](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1250) | A condition decides whether react#createElement runs |
| 16 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1252](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1252) | A condition decides whether react#createElement runs |
| 17 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1269](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1269) | A condition decides whether react#createElement runs |
| 18 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1273](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1273) | A condition decides whether react#createElement runs |
| 19 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1274](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1274) | A condition decides whether react#createElement runs |
| 20 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1276](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1276) | A condition decides whether react#createElement runs |
| 21 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1285](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1285) | A condition decides whether react#createElement runs |
| 22 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1289](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1289) | A condition decides whether react#createElement runs |
| 23 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1290](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1290) | A condition decides whether react#createElement runs |
| 24 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1292](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1292) | A condition decides whether react#createElement runs |
| 25 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1344](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1344) | A condition decides whether react#createElement runs |
| 26 | `REACT-001` | [.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts:1347](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/server.rsc.ts#L1347) | A condition decides whether react#createElement runs |
| 27 | `REACT-005` | [.agents/react-router-main/packages/react-router/lib/hooks.tsx:126](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/hooks.tsx#L126) | Unresolved argument of react#useContext |
| 28 | `REACT-009` | [.agents/react-router-main/packages/react-router/lib/components.tsx:461](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/components.tsx#L461) | A condition decides whether react#startTransition runs |
| 29 | `REACT-009` | [.agents/react-router-main/packages/react-router/lib/components.tsx:566](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/components.tsx#L566) | A condition decides whether react#startTransition runs |
| 30 | `REACT-009` | [.agents/react-router-main/packages/react-router/lib/dom/lib.tsx:1031](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/dom/lib.tsx#L1031) | A condition decides whether react#startTransition runs |
| 31 | `REACT-009` | [.agents/react-router-main/packages/react-router/lib/dom/lib.tsx:1982](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/dom/lib.tsx#L1982) | A condition decides whether react#startTransition runs |
| 32 | `REACT-009` | [.agents/react-router-main/packages/react-router/lib/rsc/browser.tsx:158](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/browser.tsx#L158) | A condition decides whether react#startTransition runs |
| 33 | `REACT-009` | [.agents/react-router-main/packages/react-router/lib/rsc/browser.tsx:185](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/browser.tsx#L185) | A condition decides whether react#startTransition runs |
| 34 | `REACT-009` | [.agents/react-router-main/packages/react-router/lib/rsc/browser.tsx:193](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/browser.tsx#L193) | A condition decides whether react#startTransition runs |
| 35 | `REACT-009` | [.agents/react-router-main/packages/react-router/lib/rsc/browser.tsx:315](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/browser.tsx#L315) | A condition decides whether react#startTransition runs |
| 36 | `REACT-009` | [.agents/react-router-main/packages/react-router/lib/rsc/browser.tsx:720](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/rsc/browser.tsx#L720) | A condition decides whether react#startTransition runs |
| 37 | `REACT-012` | [.agents/react-router-main/playground/rsc-vite/src/routes/home/home.client.tsx:34](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/playground/rsc-vite/src/routes/home/home.client.tsx#L34) | Unresolved argument of react#useActionState |
| 38 | `REACT-012` | [.agents/react-router-main/playground/rsc-vite/src/routes/home/home.client.tsx:47](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/playground/rsc-vite/src/routes/home/home.client.tsx#L47) | Unresolved argument of react#useActionState |
| 39 | `REACT-016` | [.agents/react-router-main/packages/react-router/lib/dom/lib.tsx:3137](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/dom/lib.tsx#L3137) | A condition decides whether react#useLayoutEffect runs |
| 40 | `REACT-016` | [.agents/react-router-main/packages/react-router/lib/dom/lib.tsx:3155](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/dom/lib.tsx#L3155) | A condition decides whether react#useLayoutEffect runs |
| 41 | `REACT-016` | [.agents/react-router-main/packages/react-router/lib/dom/lib.tsx:3169](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/dom/lib.tsx#L3169) | A condition decides whether react#useLayoutEffect runs |
| 42 | `REACT-018` | [.agents/react-router-main/packages/react-router/lib/dom/lib.tsx:3137](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/dom/lib.tsx#L3137) | A condition decides whether react#useLayoutEffect runs |
| 43 | `REACT-018` | [.agents/react-router-main/packages/react-router/lib/dom/lib.tsx:3155](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/dom/lib.tsx#L3155) | A condition decides whether react#useLayoutEffect runs |
| 44 | `REACT-018` | [.agents/react-router-main/packages/react-router/lib/dom/lib.tsx:3169](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router/lib/dom/lib.tsx#L3169) | A condition decides whether react#useLayoutEffect runs |
| 45 | `REACT-ROUTER-005` | [.agents/react-router-main/examples/react-router-examples/navigation-blocking/src/app.tsx:17](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/navigation-blocking/src/app.tsx#L17) | Unresolved argument of react-router#createBrowserRouter |
| 46 | `REACT-ROUTER-005` | [.agents/react-router-main/examples/react-router-examples/ssr-data-router/src/entry.client.tsx:27](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/ssr-data-router/src/entry.client.tsx#L27) | Unresolved argument of react-router#createBrowserRouter |
| 47 | `REACT-ROUTER-006` | [.agents/react-router-main/examples/react-router-examples/ssr-data-router/src/entry.server.tsx:15](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/ssr-data-router/src/entry.server.tsx#L15) | Unresolved argument of react-router#createStaticHandler |
| 48 | `REACT-ROUTER-007` | [.agents/react-router-main/examples/react-router-examples/ssr-data-router/src/entry.server.tsx:23](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/ssr-data-router/src/entry.server.tsx#L23) | Unresolved argument of react-router#createStaticRouter |
| 49 | `REACT-ROUTER-008` | [.agents/react-router-main/examples/react-router-examples/auth-router-provider/src/App.tsx:145](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/auth-router-provider/src/App.tsx#L145) | Unresolved argument of react-router#redirect |
| 50 | `REACT-ROUTER-008` | [.agents/react-router-main/examples/react-router-examples/auth-router-provider/src/App.tsx:150](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/auth-router-provider/src/App.tsx#L150) | A condition decides whether react-router#redirect runs |
| 51 | `REACT-ROUTER-008` | [.agents/react-router-main/examples/react-router-examples/auth-router-provider/src/App.tsx:196](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/auth-router-provider/src/App.tsx#L196) | A condition decides whether react-router#redirect runs |
| 52 | `REACT-ROUTER-008` | [.agents/react-router-main/examples/react-router-examples/notes/src/routes/new.jsx:33](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/notes/src/routes/new.jsx#L33) | Unresolved argument of react-router#redirect |
| 53 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/auth-router-provider/src/App.tsx:55](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/auth-router-provider/src/App.tsx#L55) | Cannot verify react-router#RouterProvider router |
| 54 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/basic-data-router/src/app.tsx:21](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/basic-data-router/src/app.tsx#L21) | Cannot verify react-router#RouterProvider router |
| 55 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/data-router/src/app.tsx:64](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/data-router/src/app.tsx#L64) | Cannot verify react-router#RouterProvider router |
| 56 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/error-boundaries/src/app.tsx:39](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/error-boundaries/src/app.tsx#L39) | Cannot verify react-router#RouterProvider router |
| 57 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/lazy-loading-router-provider/src/App.tsx:60](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/lazy-loading-router-provider/src/App.tsx#L60) | Cannot verify react-router#RouterProvider router |
| 58 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/modal-data-router/src/App.tsx:59](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/modal-data-router/src/App.tsx#L59) | Cannot verify react-router#RouterProvider router |
| 59 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/modal-route-with-outlet/src/App.tsx:38](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/modal-route-with-outlet/src/App.tsx#L38) | Cannot verify react-router#RouterProvider router |
| 60 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/navigation-blocking/src/app.tsx:44](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/navigation-blocking/src/app.tsx#L44) | Cannot verify react-router#RouterProvider router |
| 61 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/notes/src/app.jsx:38](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/notes/src/app.jsx#L38) | Cannot verify react-router#RouterProvider router |
| 62 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/scroll-restoration/src/app.tsx:50](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/scroll-restoration/src/app.tsx#L50) | Cannot verify react-router#RouterProvider router |
| 63 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/ssr-data-router/src/entry.client.tsx:32](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/ssr-data-router/src/entry.client.tsx#L32) | Cannot verify react-router#RouterProvider router |
| 64 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/ssr-data-router/src/entry.server.tsx:26](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/ssr-data-router/src/entry.server.tsx#L26) | Cannot verify react-router#StaticRouterProvider router |
| 65 | `REACT-ROUTER-010` | [.agents/react-router-main/examples/react-router-examples/view-transitions/src/main.tsx:219](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/examples/react-router-examples/view-transitions/src/main.tsx#L219) | Cannot verify react-router#RouterProvider router |
| 66 | `VALIBOT-006` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:160](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L160) | Cannot verify valibot#safeParse ~run |
| 67 | `VALIBOT-007` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:105](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L105) | Cannot verify valibot#pipe ~run |
| 68 | `VALIBOT-007` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:116](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L116) | Cannot verify valibot#pipe ~run |
| 69 | `VALIBOT-008` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:105](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L105) | Unresolved argument of valibot#pipe |
| 70 | `VALIBOT-008` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:116](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L116) | Unresolved argument of valibot#pipe |
| 71 | `VALIBOT-015` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:115](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L115) | Cannot verify valibot#optional ~run |
| 72 | `VALIBOT-015` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:121](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L121) | Cannot verify valibot#optional ~run |
| 73 | `VALIBOT-015` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:122](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L122) | Cannot verify valibot#optional ~run |
| 74 | `VALIBOT-015` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:123](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L123) | Cannot verify valibot#optional ~run |
| 75 | `VALIBOT-015` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:125](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L125) | Cannot verify valibot#array ~run |
| 76 | `VALIBOT-015` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:125](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L125) | Cannot verify valibot#optional ~run |
| 77 | `VALIBOT-015` | [.agents/react-router-main/packages/react-router-dev/config/routes.ts:129](https://github.com/rakibjpi/uday/blob/b851801e4e84ce4dc011043594e2805b9b3c34ba/.agents/react-router-main/packages/react-router-dev/config/routes.ts#L129) | Cannot verify valibot#array ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 1,565 | 0 | 369 |
| `react` | 19.2.7 | 0 | 477 | 37 | 0 |
| `@vitejs/plugin-react` | 4.5.2, 6.0.1, 6.0.2 | 0 | 100 | 0 | 68 |
| `express` | 4.18.2, 4.22.2, 5.2.1 | 0 | 6 | 0 | 82 |
| `react-dom` | 19.2.7 | 1 | 87 | 0 | 0 |
| `react-router` | 8.0.0, 8.1.0 | 0 | 40 | 21 | 0 |
| `vite` | 6.4.1, 7.3.1, 8.0.14, 8.0.2 and 1 more | 0 | 8 | 0 | 6 |
| `valibot` | 1.4.1 | 0 | 1 | 12 | 0 |
| `@testing-library/user-event` | 14.6.1 | 5 | 6 | 0 | 0 |
| `supertest` | 7.2.2 | 0 | 8 | 0 | 0 |
| `@prisma/client` | 7.8.0 | 0 | 0 | 7 | 0 |
| `vitest` | 4.1.7 | 0 | 0 | 0 | 1 |
| `tailwindcss` | 4.3.2 | 0 | 0 | 0 | 0 |
| `zod` | 4.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **6** | **2,298** | **77** | **526** |

<details>
<summary>Results by rule (65 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 3 | 0 | 16 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 7 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 0 | 29 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 0 | 5 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 2 | 0 | 17 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 0 | 0 | 8 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 0 | 1 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 0 | 1 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 0 | 1 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 0 | 1 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 0 | 1 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 0 | 1 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 17 | 19 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 3 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 55 | 1 | 0 |
| [`REACT-006`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/use.md#L7-L14) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 3 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 5 | 0 | 0 |
| [`REACT-009`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/startTransition.md#L42-L48) | 0 | 26 | 9 | 0 |
| [`REACT-010`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/cache.md#L47-L55) | 0 | 1 | 0 | 0 |
| [`REACT-012`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useActionState.md#L40-L44) | 0 | 0 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 105 | 3 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 49 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 204 | 3 | 0 |
| [`REACT-020`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactChildren.js#L366-L381) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 79 | 0 | 0 |
| [`REACT-DOM-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L276-L294) | 0 | 5 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 1 | 0 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 10 | 2 | 0 |
| [`REACT-ROUTER-006`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L4393-L4396) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-007`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/server.tsx#L364-L392) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 3 | 4 | 0 |
| [`REACT-ROUTER-009`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2232-L2274) | 0 | 2 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 13 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 12 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 12 | 0 | 0 |
| [`REACT-ROUTER-014`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/hooks.tsx#L1674-L1679) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 7 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 369 | 0 | 0 |
| [`TLR-004`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/package.json#L8-L10) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 369 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 369 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 440 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 17 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 369 | 0 | 0 |
| [`TLUE-001`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 0 | 5 | 0 | 0 |
| [`TLUE-007`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/package.json#L13-L16) | 0 | 1 | 0 | 0 |
| [`TLUE-008`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/directApi.ts#L11-L98) | 5 | 0 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 7 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 8 | 0 | 6 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 25 | 0 | 3 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 25 | 0 | 3 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 25 | 0 | 3 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 28 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 25 | 0 | 3 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 28 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.5.2 (rules cover 6.x), `express` 4.18.2, 4.22.2 (rules cover 5.x), `vite` 6.4.1, 7.3.1 (rules cover 8.x), `vitest` 4.1.7 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss`, `zod` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `react`, `react-dom`, `react-router`, `vite`, so their rules did not run.
- **No rule pack.** 148 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@architect/functions`, `@babel/core`, `@babel/generator`, `@babel/parser`, `@babel/plugin-syntax-jsx`, `@babel/preset-env`, `@babel/preset-react`, `@babel/preset-typescript`, `@babel/traverse`, `@babel/types`, `@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `@eslint/compat`, `@mdx-js/rollup`, `@octokit/request`, `@playwright/test`, `@prisma/adapter-better-sqlite3`, `@remix-run/node-fetch-server`, `@tailwindcss/vite`, `@testing-library/jest-dom`, `@types/aws-lambda`, `@types/babel__core`, `@types/babel__generator`, `@types/babel__traverse`, `@types/compression`, `@types/cross-spawn`, `@types/dedent`, `@types/express`, `@types/express-serve-static-core`, `@types/gunzip-maybe`, `@types/jest`, `@types/jsdom`, `@types/jsesc`, `@types/lambda-tester`, `@types/lodash`, `@types/morgan`, `@types/node`, `@types/npmcli__package-json`, `@types/prompts`, `@types/react`, `@types/react-dom`, `@types/react-test-renderer`, `@types/recursive-readdir`, `@types/semver`, `@types/shelljs`, `@types/source-map-support`, `@types/supertest`, `@types/tar-fs`, `@types/wait-on`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@vanilla-extract/css`, `@vanilla-extract/vite-plugin`, `@vitejs/plugin-rsc`, `argon2`, `babel-dead-code-elimination`, `babel-jest`, `babel-plugin-dev-expression`, `bcrypt`, `chart.js`, `cheerio`, `chokidar`, `compression`, `cookie-es`, `cross-env`, `cross-spawn`, `dedent`, `dotenv`, `dox`, `es-module-lexer`, `esbuild-register`, `eslint`, `eslint-config-react-app`, `eslint-plugin-flowtype`, `eslint-plugin-import`, `eslint-plugin-jest`, `eslint-plugin-jsdoc`, `eslint-plugin-jsx-a11y`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `execa`, `exit-hook`, `fast-glob`, `get-port`, `globals`, `gunzip-maybe`, `isbot`, `jest`, `jest-environment-jsdom`, `jsdom`, `jsesc`, `jsurl`, `lambda-tester`, `localforage`, `lodash`, `log-update`, `lucide-react`, `match-sorter`, `minimatch`, `morgan`, `motion`, `msw`, `node-mocks-http`, `not-react-router`, `oxlint`, `p-map`, `pathe`, `picocolors`, `pkg-types`, `postcss`, `postcss-import`, `premove`, `prettier`, `prisma`, `prompts`, `react-chartjs-2`, `react-refresh`, `react-router-devtools`, `react-server-dom-webpack`, `react-test-renderer`, `remark-frontmatter`, `remark-mdx-frontmatter`, `remix-utils`, `semver`, `serialize-javascript`, `shelljs`, `sisteransi`, `sort-by`, `sort-package-json`, `source-map-support`, `strip-ansi`, `strip-indent`, `tar-fs`, `tiny-invariant`, `tinyglobby`, `tsdown`, `tsx`, `type-fest`, `typedoc`, `typescript`, `undici`, `vite-env-only`, `vite-node`, `vite-tsconfig-paths`, `wait-on`, `wireit`, `wrangler`, `xlsx`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rakibjpi/uday.git
cd uday
git checkout b851801e4e84ce4dc011043594e2805b9b3c34ba
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
