# blitzbugg/kazhutha

The scan reported no problems. 12 of the 44 checks stayed open.

| | |
|---|---|
| Project | [blitzbugg/kazhutha](https://github.com/blitzbugg/kazhutha), "Web-based multiplayer Kazhutakali (Kazhuta) — Phase 2: Socket.IO room/session server" |
| Commit | [`0a3f6ca`](https://github.com/blitzbugg/kazhutha/tree/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 31 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 44 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **44** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [blitzbugg__kazhutha.csv](blitzbugg__kazhutha.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [server/index.ts:116](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L116) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-005` | [server/index.ts:116](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L116) | A condition decides whether express#default runs |
| 3 | `EXPRESS-005` | [server/index.ts:117](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L117) | A condition decides whether express#default runs |
| 4 | `EXPRESS-014` | [server/index.ts:122](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L122) | A condition decides whether express#default runs |
| 5 | `EXPRESS-019` | [server/index.ts:116](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L116) | A condition decides whether express#default.static runs |
| 6 | `EXPRESS-021` | [server/index.ts:122](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L122) | A condition decides whether express#default runs |
| 7 | `SOCKETIO-001` | [server/index.ts:423](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L423) | Unresolved argument of socket.io#Server |
| 8 | `SOCKETIO-001` | [server/index.ts:437](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L437) | Unresolved argument of socket.io#Server |
| 9 | `SOCKETIO-001` | [server/index.ts:444](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L444) | Unresolved argument of socket.io#Server |
| 10 | `SOCKETIO-001` | [server/index.ts:460](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L460) | Unresolved argument of socket.io#Server |
| 11 | `SOCKETIO-001` | [server/index.ts:485](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L485) | Unresolved argument of socket.io#Server |
| 12 | `SOCKETIO-004` | [server/index.ts:127](https://github.com/blitzbugg/kazhutha/blob/0a3f6ca73d7a8ed50a79cb32e928e908524ff67d/server/index.ts#L127) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.5 | 0 | 13 | 0 | 0 |
| `express` | 5.2.1 | 0 | 2 | 6 | 0 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `react` | 19.3.0 | 0 | 7 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 1 | 6 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.3.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **30** | **12** | **2** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 2 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 3 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-001`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/socket-types.ts#L39-L51) | 0 | 0 | 5 | 0 |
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
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 5 | 0 | 0 |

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
git clone https://github.com/blitzbugg/kazhutha.git
cd kazhutha
git checkout 0a3f6ca73d7a8ed50a79cb32e928e908524ff67d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
