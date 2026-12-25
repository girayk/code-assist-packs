# finos/FDC3

The scan reported no problems. 32 of the 154 checks stayed open.

| | |
|---|---|
| Project | [finos/FDC3](https://github.com/finos/FDC3) |
| Commit | [`15c1e18`](https://github.com/finos/FDC3/tree/15c1e18f1e98e5ab82ca3caca780c56d0da170a5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 474 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 154 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 54 | The code follows the rule |
| Open | 32 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 68 | The rule does not concern this place or the installed version |
| **Total** | **154** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [finos__FDC3.csv](finos__FDC3.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 25 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 7 | It is added in a way that the source does not show completely. |
| **Total** | **32** | |

<details>
<summary>All 32 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-001` | [toolbox/fdc3-example-apps/main.ts:189](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/toolbox/fdc3-example-apps/main.ts#L189) | A condition decides whether express#default.static runs |
| 2 | `EXPRESS-005` | [toolbox/fdc3-example-apps/main.ts:189](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/toolbox/fdc3-example-apps/main.ts#L189) | A condition decides whether express#default runs |
| 3 | `EXPRESS-014` | [toolbox/fdc3-example-apps/main.ts:224](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/toolbox/fdc3-example-apps/main.ts#L224) | A condition decides whether express#default runs |
| 4 | `EXPRESS-019` | [toolbox/fdc3-example-apps/main.ts:189](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/toolbox/fdc3-example-apps/main.ts#L189) | A condition decides whether express#default.static runs |
| 5 | `EXPRESS-021` | [toolbox/fdc3-example-apps/main.ts:224](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/toolbox/fdc3-example-apps/main.ts#L224) | A condition decides whether express#default runs |
| 6 | `EXPRESS-022` | [toolbox/fdc3-example-apps/main.ts:220](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/toolbox/fdc3-example-apps/main.ts#L220) | Unresolved argument of express#default |
| 7 | `JOSE-002` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:74](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L74) | Unresolved argument of jose#importJWK |
| 8 | `JOSE-002` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:82](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L82) | Unresolved argument of jose#importJWK |
| 9 | `JOSE-002` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:97](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L97) | Unresolved argument of jose#importJWK |
| 10 | `JOSE-002` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:118](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L118) | Unresolved argument of jose#importJWK |
| 11 | `JOSE-002` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:139](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L139) | Unresolved argument of jose#importJWK |
| 12 | `JOSE-002` | [packages/fdc3-security/src/impl/JosePublicFDC3Security.ts:262](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePublicFDC3Security.ts#L262) | Unresolved argument of jose#importJWK |
| 13 | `JOSE-002` | [packages/fdc3-security/src/impl/JosePublicFDC3Security.ts:273](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePublicFDC3Security.ts#L273) | Unresolved argument of jose#importJWK |
| 14 | `JOSE-002` | [packages/fdc3-security/src/impl/JosePublicFDC3Security.ts:286](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePublicFDC3Security.ts#L286) | Unresolved argument of jose#importJWK |
| 15 | `JOSE-002` | [packages/fdc3-security/test/FDC3Security.test.ts:48](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/test/FDC3Security.test.ts#L48) | A condition decides whether jose#importJWK runs |
| 16 | `JOSE-002` | [packages/fdc3-security/test/SignedIntentSupport.test.ts:44](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/test/SignedIntentSupport.test.ts#L44) | Unresolved argument of jose#importJWK |
| 17 | `JOSE-003` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:98](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L98) | Unresolved argument of jose#CompactSign |
| 18 | `JOSE-004` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:75](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L75) | Unresolved argument of jose#CompactEncrypt |
| 19 | `JOSE-004` | [packages/fdc3-security/src/impl/JosePublicFDC3Security.ts:263](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePublicFDC3Security.ts#L263) | Unresolved argument of jose#CompactEncrypt |
| 20 | `JOSE-004` | [packages/fdc3-security/src/impl/JosePublicFDC3Security.ts:287](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePublicFDC3Security.ts#L287) | Unresolved argument of jose#CompactEncrypt |
| 21 | `JOSE-004` | [packages/fdc3-security/src/impl/JosePublicFDC3Security.ts:305](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePublicFDC3Security.ts#L305) | Unresolved argument of jose#CompactEncrypt |
| 22 | `JOSE-010` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:74](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L74) | Cannot verify jose#importJWK alg |
| 23 | `JOSE-010` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:82](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L82) | Cannot verify jose#importJWK alg |
| 24 | `JOSE-010` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:97](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L97) | Cannot verify jose#importJWK alg |
| 25 | `JOSE-010` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:118](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L118) | Cannot verify jose#importJWK alg |
| 26 | `JOSE-010` | [packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts:139](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePrivateFDC3Security.ts#L139) | Cannot verify jose#importJWK alg |
| 27 | `JOSE-010` | [packages/fdc3-security/src/impl/JosePublicFDC3Security.ts:262](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePublicFDC3Security.ts#L262) | Cannot verify jose#importJWK alg |
| 28 | `JOSE-010` | [packages/fdc3-security/src/impl/JosePublicFDC3Security.ts:273](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePublicFDC3Security.ts#L273) | Cannot verify jose#importJWK alg |
| 29 | `JOSE-010` | [packages/fdc3-security/src/impl/JosePublicFDC3Security.ts:286](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/src/impl/JosePublicFDC3Security.ts#L286) | Cannot verify jose#importJWK alg |
| 30 | `JOSE-010` | [packages/fdc3-security/test/FDC3Security.test.ts:48](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/test/FDC3Security.test.ts#L48) | A condition decides whether jose#importJWK runs |
| 31 | `JOSE-010` | [packages/fdc3-security/test/SignedIntentSupport.test.ts:44](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/packages/fdc3-security/test/SignedIntentSupport.test.ts#L44) | Cannot verify jose#importJWK alg |
| 32 | `SOCKETIO-004` | [toolbox/fdc3-for-web/demo/src/server/main.ts:22](https://github.com/finos/FDC3/blob/15c1e18f1e98e5ab82ca3caca780c56d0da170a5/toolbox/fdc3-for-web/demo/src/server/main.ts#L22) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jose` | 6.2.19 | 0 | 29 | 25 | 2 |
| `react` | 17.0.2, 18.3.1, 19.3.1 | 0 | 2 | 0 | 53 |
| `@vitejs/plugin-react` | 6.3.1 | 0 | 12 | 0 | 2 |
| `express` | 5.3.0 | 0 | 5 | 6 | 2 |
| `react-dom` | 17.0.2, 18.3.1, 19.3.1 | 0 | 0 | 0 | 8 |
| `vite` | 8.4.1 | 0 | 5 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 1 | 1 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **54** | **32** | **68** |

<details>
<summary>Results by rule (35 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 1 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 2 | 1 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 1 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 1 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 10 | 0 |
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 1 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 4 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 2 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 2 | 0 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 10 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 1 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 25 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 1 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 0 | 0 | 1 |
| [`REACT-015`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L2852-L2870) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 1 | 0 | 24 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 1 | 0 | 26 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 7 |
| [`REACT-DOM-004`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/CHANGELOG.md#L310-L315) | 0 | 0 | 0 | 1 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 5 | 0 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 2 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 2 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 17.0.2, 18.3.1 (rules cover 19.x), `react-dom` 17.0.2, 18.3.1 (rules cover 19.x), `vitest` 4.1.12 (rules cover 5.x).
- **Compiled files.** 3 bundled or binary files were left out.
- **No rule pack.** 103 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@apidevtools/json-schema-ref-parser`, `@apidevtools/swagger-parser`, `@azure/msal-browser`, `@cucumber/cucumber`, `@cucumber/html-formatter`, `@cucumber/messages`, `@cucumber/pretty-formatter`, `@docusaurus/core`, `@docusaurus/plugin-client-redirects`, `@docusaurus/preset-classic`, `@docusaurus/theme-mermaid`, `@emotion/react`, `@emotion/styled`, `@eslint/js`, `@finos/cucumber-testing-steps`, `@fontsource/roboto`, `@fontsource/source-code-pro`, `@mermaid-js/layout-elk`, `@mui/icons-material`, `@mui/material`, `@playwright/test`, `@rollup/plugin-commonjs`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`, `@types/chai`, `@types/color`, `@types/express`, `@types/jsoneditor`, `@types/mocha`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/uuid`, `@types/wtfnode`, `@vitejs/plugin-legacy`, `@vitest/coverage-v8`, `@vitest/ui`, `ajv`, `ajv-formats`, `buffer`, `chai`, `clsx`, `color`, `concurrently`, `cpy-cli`, `cross-env`, `cucumber-console-formatter`, `del-cli`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-import-x`, `events`, `express-rate-limit`, `fdc3-1.2`, `fs-extra`, `globals`, `husky`, `js-yaml`, `jsdom`, `json-canonicalize`, `jsoneditor`, `jsonschema`, `lint-staged`, `message-await`, `mkdirp`, `mobx`, `mobx-react`, `mocha`, `nanoid`, `normalize.css`, `openapi-typescript`, `path-browserify`, `pixelmatch`, `prettier`, `prism-react-renderer`, `process`, `quickpickle`, `quicktype`, `redocusaurus`, `replace-in-files-cli`, `replace-json-property`, `rimraf`, `rollup`, `rollup-plugin-dts`, `semver`, `shx`, `socket.io-client`, `source-map-support`, `stream-browserify`, `syncpack`, `terser`, `ts-morph`, `tsx`, `typescript`, `typescript-eslint`, `util`, `uuid`, `vite-express`, `vite-plugin-css-injected-by-js`, `ws`, `wtfnode`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/finos/FDC3.git
cd FDC3
git checkout 15c1e18f1e98e5ab82ca3caca780c56d0da170a5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
