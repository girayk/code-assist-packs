# Anh1264/afterlight

The scan reported no problems. 20 of the 90 checks stayed open.

| | |
|---|---|
| Project | [Anh1264/afterlight](https://github.com/Anh1264/afterlight) |
| Commit | [`21ada0a`](https://github.com/Anh1264/afterlight/tree/21ada0a17076cfdea14fec251873a7012a984503) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 95 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 90 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 69 | The code follows the rule |
| Open | 20 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **90** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Anh1264__afterlight.csv](Anh1264__afterlight.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 15 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 5 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **20** | |

<details>
<summary>All 20 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [server/app.ts:162](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L162) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-005` | [server/app.ts:162](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L162) | A condition decides whether express#default runs |
| 3 | `EXPRESS-005` | [server/app.ts:163](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L163) | A condition decides whether express#default runs |
| 4 | `EXPRESS-005` | [server/app.ts:164](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L164) | A condition decides whether express#default runs |
| 5 | `EXPRESS-007` | [server/app.ts:163](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L163) | A condition decides whether express#default runs |
| 6 | `EXPRESS-014` | [server/app.ts:164](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L164) | A condition decides whether express#default runs |
| 7 | `EXPRESS-019` | [server/app.ts:162](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L162) | A condition decides whether express#default.static runs |
| 8 | `EXPRESS-021` | [server/app.ts:164](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L164) | A condition decides whether express#default runs |
| 9 | `REACT-013` | [client/src/App.tsx:20](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/client/src/App.tsx#L20) | Unresolved argument of react#useSyncExternalStore |
| 10 | `REACT-013` | [client/src/components/Game.tsx:89](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/client/src/components/Game.tsx#L89) | Unresolved argument of react#useSyncExternalStore |
| 11 | `REACT-014` | [client/src/App.tsx:20](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/client/src/App.tsx#L20) | Unresolved argument of react#useSyncExternalStore |
| 12 | `REACT-014` | [client/src/components/Game.tsx:89](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/client/src/components/Game.tsx#L89) | Unresolved argument of react#useSyncExternalStore |
| 13 | `SOCKETIO-001` | [server/app.ts:246](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L246) | A condition decides whether socket.io#Server runs |
| 14 | `SOCKETIO-001` | [server/app.ts:263](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L263) | A condition decides whether socket.io#Server runs |
| 15 | `SOCKETIO-001` | [server/app.ts:295](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L295) | A condition decides whether socket.io#Server runs |
| 16 | `SOCKETIO-001` | [server/app.ts:361](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L361) | A condition decides whether socket.io#Server runs |
| 17 | `SOCKETIO-001` | [server/app.ts:440](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L440) | A condition decides whether socket.io#Server runs |
| 18 | `SOCKETIO-001` | [server/app.ts:659](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L659) | A condition decides whether socket.io#Server runs |
| 19 | `SOCKETIO-002` | [server/app.ts:449](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L449) | A condition decides whether socket.io#Server runs |
| 20 | `SOCKETIO-004` | [server/app.ts:173](https://github.com/Anh1264/afterlight/blob/21ada0a17076cfdea14fec251873a7012a984503/server/app.ts#L173) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 36 | 4 | 0 |
| `vitest` | 5.0.3 | 0 | 19 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 4 | 8 | 0 |
| `express` | 5.2.1 | 0 | 2 | 8 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 6 | 0 | 1 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.2 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **69** | **20** | **1** |

<details>
<summary>Results by rule (31 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 0 | 1 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 0 | 2 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 14 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 18 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 2 | 6 | 0 |
| [`SOCKETIO-002`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket.ts#L235-L245) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 12 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 6 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@playwright/test`, `@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `concurrently`, `framer-motion`, `socket.io-client`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Anh1264/afterlight.git
cd afterlight
git checkout 21ada0a17076cfdea14fec251873a7012a984503
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
