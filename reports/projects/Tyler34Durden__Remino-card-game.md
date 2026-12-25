# Tyler34Durden/Remino-card-game

The scan reported no problems. 9 of the 148 checks stayed open.

| | |
|---|---|
| Project | [Tyler34Durden/Remino-card-game](https://github.com/Tyler34Durden/Remino-card-game) |
| Commit | [`117ab76`](https://github.com/Tyler34Durden/Remino-card-game/tree/117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 48 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 148 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 137 | The code follows the rule |
| Open | 9 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **148** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Tyler34Durden__Remino-card-game.csv](Tyler34Durden__Remino-card-game.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 8 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **9** | |

<details>
<summary>All 9 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [server/app.ts:71](https://github.com/Tyler34Durden/Remino-card-game/blob/117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82/server/app.ts#L71) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-005` | [server/app.ts:71](https://github.com/Tyler34Durden/Remino-card-game/blob/117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82/server/app.ts#L71) | A condition decides whether express#default runs |
| 3 | `EXPRESS-014` | [server/app.ts:72](https://github.com/Tyler34Durden/Remino-card-game/blob/117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82/server/app.ts#L72) | A condition decides whether express#default runs |
| 4 | `EXPRESS-019` | [server/app.ts:71](https://github.com/Tyler34Durden/Remino-card-game/blob/117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82/server/app.ts#L71) | A condition decides whether express#default.static runs |
| 5 | `EXPRESS-021` | [server/app.ts:72](https://github.com/Tyler34Durden/Remino-card-game/blob/117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82/server/app.ts#L72) | A condition decides whether express#default runs |
| 6 | `EXPRESS-022` | [server/app.ts:72](https://github.com/Tyler34Durden/Remino-card-game/blob/117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82/server/app.ts#L72) | A condition decides whether express#default runs |
| 7 | `REACT-DOM-001` | [src/main.tsx:17](https://github.com/Tyler34Durden/Remino-card-game/blob/117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82/src/main.tsx#L17) | A condition decides whether react-dom/client#createRoot runs |
| 8 | `SOCKETIO-001` | [server/app.ts:45](https://github.com/Tyler34Durden/Remino-card-game/blob/117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82/server/app.ts#L45) | A condition decides whether socket.io#Server runs |
| 9 | `SOCKETIO-004` | [server/app.ts:37](https://github.com/Tyler34Durden/Remino-card-game/blob/117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82/server/app.ts#L37) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 117 | 0 | 0 |
| `express` | 5.2.1 | 0 | 3 | 6 | 0 |
| `vitest` | 5.0.1 | 0 | 9 | 0 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `socket.io` | 4.8.3 | 0 | 2 | 2 | 0 |
| `react-dom` | 19.3.0 | 0 | 0 | 1 | 0 |
| `vite` | 8.3.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **137** | **9** | **2** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 1 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 2 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 33 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 6 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 78 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 1 | 1 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 6 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/express`, `@types/node`, `@types/react`, `@types/react-dom`, `concurrently`, `socket.io-client`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Tyler34Durden/Remino-card-game.git
cd Remino-card-game
git checkout 117ab7600f0a67c428fe3b2bdd7f8d74e2f9dc82
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
