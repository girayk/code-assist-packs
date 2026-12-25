# TarekM-7/inventory-management-client

The scan reported no problems. 25 of the 65 checks stayed open.

| | |
|---|---|
| Project | [TarekM-7/inventory-management-client](https://github.com/TarekM-7/inventory-management-client) |
| Commit | [`f013849`](https://github.com/TarekM-7/inventory-management-client/tree/f0138496e5f0cab6b857c49757582b261fc366bb) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 30 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 65 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 38 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **65** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TarekM-7__inventory-management-client.csv](TarekM-7__inventory-management-client.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `REACT-ROUTER-010` | [src/main.tsx:10](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/main.tsx#L10) | Cannot verify react-router/dom#RouterProvider router |
| 2 | `VALIBOT-006` | [src/actions/movementActions.ts:10](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/actions/movementActions.ts#L10) | Cannot verify valibot#safeParse ~run |
| 3 | `VALIBOT-006` | [src/actions/productActions.ts:9](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/actions/productActions.ts#L9) | Cannot verify valibot#safeParse ~run |
| 4 | `VALIBOT-006` | [src/services/MovementService.ts:12](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/services/MovementService.ts#L12) | Cannot verify valibot#parse ~run |
| 5 | `VALIBOT-006` | [src/services/MovementService.ts:25](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/services/MovementService.ts#L25) | Cannot verify valibot#parse ~run |
| 6 | `VALIBOT-006` | [src/services/MovementService.ts:32](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/services/MovementService.ts#L32) | Cannot verify valibot#parse ~run |
| 7 | `VALIBOT-006` | [src/services/ProductService.ts:7](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/services/ProductService.ts#L7) | Cannot verify valibot#parse ~run |
| 8 | `VALIBOT-006` | [src/services/ProductService.ts:16](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/services/ProductService.ts#L16) | Cannot verify valibot#parse ~run |
| 9 | `VALIBOT-007` | [src/types/index.ts:47](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L47) | Cannot verify valibot#pipe ~run |
| 10 | `VALIBOT-007` | [src/types/index.ts:53](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L53) | Cannot verify valibot#pipe ~run |
| 11 | `VALIBOT-007` | [src/types/index.ts:85](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L85) | Cannot verify valibot#pipe ~run |
| 12 | `VALIBOT-007` | [src/types/index.ts:87](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L87) | Cannot verify valibot#pipe ~run |
| 13 | `VALIBOT-007` | [src/types/index.ts:96](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L96) | Cannot verify valibot#pipe ~run |
| 14 | `VALIBOT-008` | [src/types/index.ts:47](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L47) | Unresolved argument of valibot#pipe |
| 15 | `VALIBOT-008` | [src/types/index.ts:53](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L53) | Unresolved argument of valibot#pipe |
| 16 | `VALIBOT-008` | [src/types/index.ts:85](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L85) | Unresolved argument of valibot#pipe |
| 17 | `VALIBOT-008` | [src/types/index.ts:87](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L87) | Unresolved argument of valibot#pipe |
| 18 | `VALIBOT-008` | [src/types/index.ts:96](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L96) | Unresolved argument of valibot#pipe |
| 19 | `VALIBOT-013` | [src/types/index.ts:85](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L85) | Unresolved argument of valibot#transform |
| 20 | `VALIBOT-013` | [src/types/index.ts:91](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L91) | Unresolved argument of valibot#transform |
| 21 | `VALIBOT-015` | [src/types/index.ts:36](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L36) | Cannot verify valibot#array ~run |
| 22 | `VALIBOT-015` | [src/types/index.ts:68](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L68) | Cannot verify valibot#nullable ~run |
| 23 | `VALIBOT-015` | [src/types/index.ts:78](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L78) | Cannot verify valibot#array ~run |
| 24 | `VALIBOT-015` | [src/types/index.ts:102](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L102) | Cannot verify valibot#array ~run |
| 25 | `VALIBOT-017` | [src/types/index.ts:102](https://github.com/TarekM-7/inventory-management-client/blob/f0138496e5f0cab6b857c49757582b261fc366bb/src/types/index.ts#L102) | Cannot verify valibot#omit ~run |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `valibot` | 1.5.0 | 0 | 15 | 24 | 0 |
| `axios` | 1.20.0 | 0 | 11 | 0 | 1 |
| `react-router` | 8.5.0 | 0 | 6 | 1 | 0 |
| `@vitejs/plugin-react` | 6.1.2 | 0 | 5 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `react` | 19.3.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **38** | **25** | **2** |

<details>
<summary>Results by rule (25 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 9 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-005`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/router.ts#L1064-L1067) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-008`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/router/utils.ts#L2319-L2334) | 0 | 3 | 0 | 0 |
| [`REACT-ROUTER-010`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L415-L424) | 0 | 0 | 1 | 0 |
| [`REACT-ROUTER-011`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/components.tsx#L302-L420) | 0 | 1 | 0 | 0 |
| [`REACT-ROUTER-012`](https://github.com/remix-run/react-router/blob/d4bd6c3d8dfc34c4bb8fe4f0329edbf02e38585d/packages/react-router/lib/dom/lib.tsx#L138-L622) | 0 | 1 | 0 | 0 |
| [`VALIBOT-006`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/parse/parse.ts#L20-L32) | 0 | 0 | 7 | 0 |
| [`VALIBOT-007`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2685-L2698) | 0 | 0 | 5 | 0 |
| [`VALIBOT-008`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/pipe/pipe.ts#L2698-L2722) | 0 | 0 | 5 | 0 |
| [`VALIBOT-010`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/minLength/minLength.ts#L102-L126) | 0 | 3 | 0 | 0 |
| [`VALIBOT-011`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/union/union.ts#L90-L100) | 0 | 2 | 0 | 0 |
| [`VALIBOT-013`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/actions/transform/transform.ts#L30-L46) | 0 | 0 | 2 | 0 |
| [`VALIBOT-015`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/array/array.ts#L87-L101) | 0 | 0 | 4 | 0 |
| [`VALIBOT-016`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/schemas/object/object.ts#L61-L63) | 0 | 10 | 0 | 0 |
| [`VALIBOT-017`](https://github.com/open-circle/valibot/blob/8bf78616c34fb9d2fa15eae497f4877f1af8335b/library/src/methods/partial/partial.ts#L280-L298) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `react`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource-variable/roboto`, `@heroicons/react`, `@tailwindcss/vite`, `@types/node`, `@types/react`, `@types/react-dom`, `oxlint`, `prettier`, `prettier-plugin-tailwindcss`, `react-loading-indicators`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TarekM-7/inventory-management-client.git
cd inventory-management-client
git checkout f0138496e5f0cab6b857c49757582b261fc366bb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
