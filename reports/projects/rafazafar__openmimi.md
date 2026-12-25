# rafazafar/openmimi

The scan reported no problems. 7 of the 322 checks stayed open.

| | |
|---|---|
| Project | [rafazafar/openmimi](https://github.com/rafazafar/openmimi), "Open-source, all-in-one meeting transcription and sharing. A self-hosted alternative to Notta." |
| Commit | [`b1e7afa`](https://github.com/rafazafar/openmimi/tree/b1e7afa2759d1922fd7c6af8a33a01772c03ecd4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 121 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 322 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 313 | The code follows the rule |
| Open | 7 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **322** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rafazafar__openmimi.csv](rafazafar__openmimi.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 3 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **7** | |

<details>
<summary>All 7 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `HONO-016` | [worker/calendar.ts:214](https://github.com/rafazafar/openmimi/blob/b1e7afa2759d1922fd7c6af8a33a01772c03ecd4/worker/calendar.ts#L214) | Cannot verify hono/cookie#setCookie partitioned |
| 2 | `REACT-002` | [src/ui.tsx:90](https://github.com/rafazafar/openmimi/blob/b1e7afa2759d1922fd7c6af8a33a01772c03ecd4/src/ui.tsx#L90) | Unresolved argument of react#cloneElement |
| 3 | `REACT-016` | [src/store.tsx:74](https://github.com/rafazafar/openmimi/blob/b1e7afa2759d1922fd7c6af8a33a01772c03ecd4/src/store.tsx#L74) | Unresolved argument of react#useEffect |
| 4 | `REACT-DOM-003` | [src/Player.tsx:36](https://github.com/rafazafar/openmimi/blob/b1e7afa2759d1922fd7c6af8a33a01772c03ecd4/src/Player.tsx#L36) | A condition decides whether react-dom#createPortal runs |
| 5 | `REACT-DOM-003` | [src/Player.tsx:37](https://github.com/rafazafar/openmimi/blob/b1e7afa2759d1922fd7c6af8a33a01772c03ecd4/src/Player.tsx#L37) | A condition decides whether react-dom#createPortal runs |
| 6 | `REACT-DOM-003` | [src/Transcript.tsx:83](https://github.com/rafazafar/openmimi/blob/b1e7afa2759d1922fd7c6af8a33a01772c03ecd4/src/Transcript.tsx#L83) | A condition decides whether react-dom#createPortal runs |
| 7 | `REACT-DOM-003` | [src/ui.tsx:91](https://github.com/rafazafar/openmimi/blob/b1e7afa2759d1922fd7c6af8a33a01772c03ecd4/src/ui.tsx#L91) | A condition decides whether react-dom#createPortal runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 267 | 2 | 0 |
| `vitest` | 5.1.2 | 0 | 27 | 0 | 0 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 11 | 0 | 2 |
| `react-dom` | 19.3.1 | 0 | 4 | 4 | 0 |
| `hono` | 5.0.5 | 0 | 3 | 1 | 0 |
| `vite` | 8.4.5 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **313** | **7** | **2** |

<details>
<summary>Results by rule (24 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 1 | 0 | 0 |
| [`HONO-005`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jws.ts#L221-L222) | 0 | 1 | 0 | 0 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 1 | 0 |
| [`HONO-019`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/jwt/jwt.ts#L263-L265) | 0 | 1 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 5 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 5 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 93 | 1 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 18 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 144 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 4 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 4 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 26 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/vitest-plugin`, `@types/chrome`, `@types/node`, `@types/react`, `@types/react-dom`, `cf`, `playwright-core`, `typescript`, `uqr`, `wrangler`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rafazafar/openmimi.git
cd openmimi
git checkout b1e7afa2759d1922fd7c6af8a33a01772c03ecd4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
