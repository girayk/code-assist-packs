# nabre/Registro

The scan reported no problems. 24 of the 322 checks stayed open.

| | |
|---|---|
| Project | [nabre/Registro](https://github.com/nabre/Registro), "Registro di classe per docenti: calendario delle lezioni, classi e persone in formazione, piani lezione e momenti di valutazione." |
| Commit | [`8cb146a`](https://github.com/nabre/Registro/tree/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,462 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 322 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 298 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **322** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nabre__Registro.csv](nabre__Registro.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 13 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 11 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-DOM-001` | [ui/assistantWindow.tsx:36](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/ui/assistantWindow.tsx#L36) | A condition decides whether react-dom/client#createRoot runs |
| 2 | `REACT-DOM-001` | [ui/main.tsx:180](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/ui/main.tsx#L180) | A condition decides whether react-dom/client#createRoot runs |
| 3 | `REACT-DOM-001` | [ui/projection.tsx:46](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/ui/projection.tsx#L46) | A condition decides whether react-dom/client#createRoot runs |
| 4 | `REACT-DOM-003` | [ui/components/hint.tsx:178](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/ui/components/hint.tsx#L178) | A condition decides whether react-dom#createPortal runs |
| 5 | `VALIBOT-006` | [contract/schemas.ts:144](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L144) | Cannot verify valibot#safeParse ~run |
| 6 | `VALIBOT-007` | [contract/schemas.ts:162](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L162) | Cannot verify valibot#pipe ~run |
| 7 | `VALIBOT-007` | [contract/schemas.ts:385](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L385) | A condition decides whether valibot#pipe runs |
| 8 | `VALIBOT-008` | [contract/schemas.ts:162](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L162) | Unresolved argument of valibot#pipe |
| 9 | `VALIBOT-008` | [contract/schemas.ts:385](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L385) | A condition decides whether valibot#pipe runs |
| 10 | `VALIBOT-009` | [contract/schemas.ts:190](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L190) | A condition decides whether valibot#regex runs |
| 11 | `VALIBOT-009` | [contract/schemas.ts:302](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L302) | Unresolved argument of valibot#regex |
| 12 | `VALIBOT-009` | [contract/schemas.ts:337](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L337) | Unresolved argument of valibot#regex |
| 13 | `VALIBOT-010` | [contract/schemas.ts:188](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L188) | A condition decides whether valibot#minLength runs |
| 14 | `VALIBOT-010` | [contract/schemas.ts:189](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L189) | A condition decides whether valibot#maxLength runs |
| 15 | `VALIBOT-010` | [contract/schemas.ts:359](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L359) | A condition decides whether valibot#minLength runs |
| 16 | `VALIBOT-010` | [contract/schemas.ts:360](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L360) | A condition decides whether valibot#maxLength runs |
| 17 | `VALIBOT-011` | [contract/schemas.ts:232](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L232) | Unresolved argument of valibot#picklist |
| 18 | `VALIBOT-015` | [contract/schemas.ts:358](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L358) | Cannot verify valibot#array ~run |
| 19 | `VALIBOT-015` | [contract/schemas.ts:363](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L363) | Cannot verify valibot#array ~run |
| 20 | `VALIBOT-015` | [contract/schemas.ts:384](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L384) | A condition decides whether valibot#optional runs |
| 21 | `VALIBOT-015` | [contract/schemas.ts:385](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L385) | A condition decides whether valibot#nullish runs |
| 22 | `VALIBOT-015` | [contract/schemas.ts:404](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L404) | Cannot verify valibot#nullable ~run |
| 23 | `VALIBOT-016` | [contract/schemas.ts:477](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L477) | Unresolved argument of valibot#objectWithRest |
| 24 | `VALIBOT-016` | [contract/schemas.ts:478](https://github.com/nabre/Registro/blob/8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f/contract/schemas.ts#L478) | Unresolved argument of valibot#object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 280 | 0 | 0 |
| `valibot` | 1.5.0 | 0 | 7 | 20 | 0 |
| `react-dom` | 19.3.1 | 0 | 11 | 4 | 0 |
| **Total** | | **0** | **298** | **24** | **0** |

<details>
<summary>Results by rule (21 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 3 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-011`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useReducer.md#L39-L43) | 0 | 24 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 6 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 6 | 0 | 0 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 109 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 2 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 127 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 11 | 3 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 1 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 1 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 2 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 2 | 0 |
| [`VALIBOT-009`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/regex/regex.ts#L92-L111) | 0 | 0 | 3 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 1 | 4 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 0 | 1 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 6 | 0 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 5 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 28 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cantoo/pdf-lib`, `@eslint/js`, `@playwright/test`, `@stryker-mutator/core`, `@stylistic/eslint-plugin`, `@tanstack/virtual-core`, `@types/node`, `@types/react`, `@types/react-dom`, `axe-core`, `chokidar`, `dependency-cruiser`, `electron`, `electron-builder`, `electron-updater`, `esbuild`, `eslint`, `eslint-plugin-react-hooks`, `fast-check`, `globals`, `immer`, `knip`, `license-checker-rseidelsohn`, `node-llama-cpp`, `pdfjs-dist`, `temporal-polyfill`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nabre/Registro.git
cd Registro
git checkout 8cb146a4b52ce3b4e6bc791dd1f562c1e07dfb6f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
