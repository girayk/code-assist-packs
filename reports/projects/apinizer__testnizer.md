# apinizer/testnizer

The scan reported no problems. 55 of the 9,994 checks stayed open.

| | |
|---|---|
| Project | [apinizer/testnizer](https://github.com/apinizer/testnizer), "Testnizer — Cross-platform desktop API testing application" |
| Commit | [`e272c74`](https://github.com/apinizer/testnizer/tree/e272c748970af1e17a36db9336e8855bc398643d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,392 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9,994 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6,121 | The code follows the rule |
| Open | 55 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3,818 | The rule does not concern this place or the installed version |
| **Total** | **9,994** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [apinizer__testnizer.csv.gz](apinizer__testnizer.csv.gz). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 39 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 16 | It is added in a way that the source does not show completely. |
| **Total** | **55** | |

<details>
<summary>All 55 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-005` | [src/main/protocols/http.engine.ts:921](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/protocols/http.engine.ts#L921) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 2 | `AXIOS-005` | [src/main/protocols/http.engine.ts:937](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/protocols/http.engine.ts#L937) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 3 | `AXIOS-005` | [src/main/protocols/http.engine.ts:968](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/protocols/http.engine.ts#L968) | Cannot verify axios#default.request baseUrl, withXsrfToken |
| 4 | `AXIOS-008` | [src/main/protocols/http.engine.ts:921](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/protocols/http.engine.ts#L921) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 5 | `AXIOS-008` | [src/main/protocols/http.engine.ts:937](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/protocols/http.engine.ts#L937) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 6 | `AXIOS-008` | [src/main/protocols/http.engine.ts:968](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/protocols/http.engine.ts#L968) | Cannot verify axios#default.request transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterce |
| 7 | `AXIOS-011` | [src/main/protocols/http.engine.ts:937](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/protocols/http.engine.ts#L937) | Cannot verify axios#default.request validateStatus |
| 8 | `AXIOS-011` | [src/main/protocols/http.engine.ts:968](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/protocols/http.engine.ts#L968) | Cannot verify axios#default.request validateStatus |
| 9 | `JOSE-002` | [src/main/lib/jose-runtime.ts:144](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/lib/jose-runtime.ts#L144) | Unresolved argument of jose#importJWK |
| 10 | `JOSE-002` | [src/renderer/lib/tools/jwk.ts:337](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/lib/tools/jwk.ts#L337) | Unresolved argument of jose#importJWK |
| 11 | `JOSE-002` | [src/renderer/lib/tools/jwt.ts:146](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/lib/tools/jwt.ts#L146) | A condition decides whether jose#importJWK runs |
| 12 | `JOSE-002` | [src/shared/script/jose.ts:192](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/shared/script/jose.ts#L192) | A condition decides whether jose#importJWK runs |
| 13 | `JOSE-003` | [src/main/lib/jose-runtime.ts:184](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/lib/jose-runtime.ts#L184) | Unresolved argument of jose#CompactSign |
| 14 | `JOSE-003` | [src/shared/script/jose.ts:291](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/shared/script/jose.ts#L291) | Unresolved argument of jose#CompactSign |
| 15 | `JOSE-004` | [src/main/lib/jose-runtime.ts:210](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/lib/jose-runtime.ts#L210) | Unresolved argument of jose#CompactEncrypt |
| 16 | `JOSE-005` | [src/main/lib/jose-runtime.ts:277](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/lib/jose-runtime.ts#L277) | Unresolved argument of jose#decodeJwt |
| 17 | `JOSE-005` | [src/renderer/lib/tools/jwt.ts:232](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/lib/tools/jwt.ts#L232) | Unresolved argument of jose#decodeJwt |
| 18 | `JOSE-005` | [src/shared/script/jose.ts:279](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/shared/script/jose.ts#L279) | Unresolved argument of jose#decodeJwt |
| 19 | `JOSE-006` | [src/main/lib/jose-runtime.ts:245](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/lib/jose-runtime.ts#L245) | Cannot verify jose#createLocalJWKSet keys |
| 20 | `JOSE-006` | [src/renderer/lib/tools/jwk.ts:614](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/lib/tools/jwk.ts#L614) | Cannot verify jose#createLocalJWKSet keys |
| 21 | `JOSE-008` | [src/renderer/lib/tools/jwk.ts:417](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/lib/tools/jwk.ts#L417) | Unresolved argument of jose#calculateJwkThumbprint |
| 22 | `JOSE-008` | [src/renderer/lib/tools/jwk.ts:418](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/lib/tools/jwk.ts#L418) | Unresolved argument of jose#calculateJwkThumbprintUri |
| 23 | `JOSE-010` | [src/main/lib/jose-runtime.ts:144](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/lib/jose-runtime.ts#L144) | Cannot verify jose#importJWK alg |
| 24 | `JOSE-010` | [src/renderer/lib/tools/jwk.ts:337](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/lib/tools/jwk.ts#L337) | Cannot verify jose#importJWK alg |
| 25 | `JOSE-010` | [src/renderer/lib/tools/jwt.ts:146](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/lib/tools/jwt.ts#L146) | A condition decides whether jose#importJWK runs |
| 26 | `JOSE-010` | [src/shared/script/jose.ts:192](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/shared/script/jose.ts#L192) | A condition decides whether jose#importJWK runs |
| 27 | `JOSE-011` | [src/main/lib/jose-runtime.ts:160](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/main/lib/jose-runtime.ts#L160) | Unresolved argument of jose#SignJWT |
| 28 | `JOSE-011` | [src/shared/script/jose.ts:250](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/shared/script/jose.ts#L250) | Unresolved argument of jose#SignJWT |
| 29 | `REACT-001` | [src/renderer/components/shared/EmptyState.tsx:58](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/shared/EmptyState.tsx#L58) | A condition decides whether react#createElement runs |
| 30 | `REACT-001` | [tests/renderer/reveal-suite-item.test.tsx:109](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/renderer/reveal-suite-item.test.tsx#L109) | A condition decides whether react#default.createElement runs |
| 31 | `REACT-018` | [src/renderer/lib/use-stale-guard.ts:57](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/lib/use-stale-guard.ts#L57) | Unresolved argument of react#useEffect |
| 32 | `REACT-DOM-003` | [src/renderer/components/layout/ToolsDropdown.tsx:158](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/layout/ToolsDropdown.tsx#L158) | A condition decides whether react-dom#createPortal runs |
| 33 | `REACT-DOM-003` | [src/renderer/components/layout/Workbench.tsx:834](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/layout/Workbench.tsx#L834) | A condition decides whether react-dom#createPortal runs |
| 34 | `REACT-DOM-003` | [src/renderer/components/mock/MockNewMenu.tsx:168](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/mock/MockNewMenu.tsx#L168) | A condition decides whether react-dom#createPortal runs |
| 35 | `REACT-DOM-003` | [src/renderer/components/protocols/ai-chat/AiProviderSelect.tsx:83](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/protocols/ai-chat/AiProviderSelect.tsx#L83) | A condition decides whether react-dom#createPortal runs |
| 36 | `REACT-DOM-003` | [src/renderer/components/protocols/mcp/McpCopyAsMenu.tsx:141](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/protocols/mcp/McpCopyAsMenu.tsx#L141) | A condition decides whether react-dom#createPortal runs |
| 37 | `REACT-DOM-003` | [src/renderer/components/shared/EnvironmentSelector.tsx:114](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/shared/EnvironmentSelector.tsx#L114) | A condition decides whether react-dom#createPortal runs |
| 38 | `REACT-DOM-003` | [src/renderer/components/shared/VariableAutocompleteInput.tsx:523](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/shared/VariableAutocompleteInput.tsx#L523) | A condition decides whether react-dom#createPortal runs |
| 39 | `REACT-DOM-003` | [src/renderer/components/shared/VariableAutocompleteInput.tsx:625](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/shared/VariableAutocompleteInput.tsx#L625) | A condition decides whether react-dom#createPortal runs |
| 40 | `REACT-DOM-003` | [src/renderer/components/sidebar/ImportDropdown.tsx:103](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/sidebar/ImportDropdown.tsx#L103) | A condition decides whether react-dom#createPortal runs |
| 41 | `REACT-DOM-003` | [src/renderer/components/sidebar/NewDropdown.tsx:166](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/src/renderer/components/sidebar/NewDropdown.tsx#L166) | A condition decides whether react-dom#createPortal runs |
| 42 | `SOCKETIO-004` | [scripts/socketio-echo-server.cjs:52](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/scripts/socketio-echo-server.cjs#L52) | Unresolved argument of socket.io#Server |
| 43 | `SOCKETIO-004` | [tests/e2e/servers/socketio-server.ts:23](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/e2e/servers/socketio-server.ts#L23) | Unresolved argument of socket.io#Server |
| 44 | `SOCKETIO-004` | [tests/main/handlers/realtime-grpc-certificates.test.ts:101](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/handlers/realtime-grpc-certificates.test.ts#L101) | Unresolved argument of socket.io#Server |
| 45 | `SOCKETIO-004` | [tests/main/realtime-proxy-tunnel.test.ts:187](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/realtime-proxy-tunnel.test.ts#L187) | Unresolved argument of socket.io#Server |
| 46 | `SOCKETIO-004` | [tests/main/realtime-proxy-tunnel.test.ts:414](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/realtime-proxy-tunnel.test.ts#L414) | Unresolved argument of socket.io#Server |
| 47 | `SOCKETIO-004` | [tests/main/realtime-proxy.test.ts:124](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/realtime-proxy.test.ts#L124) | Unresolved argument of socket.io#Server |
| 48 | `SOCKETIO-004` | [tests/main/socketio-client-versions.test.ts:54](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/socketio-client-versions.test.ts#L54) | Unresolved argument of socket.io#Server |
| 49 | `SOCKETIO-004` | [tests/main/socketio-client-versions.test.ts:74](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/socketio-client-versions.test.ts#L74) | Unresolved argument of socket.io#Server |
| 50 | `SOCKETIO-004` | [tests/main/socketio-engine-parity.test.ts:75](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/socketio-engine-parity.test.ts#L75) | Unresolved argument of socket.io#Server |
| 51 | `SOCKETIO-004` | [tests/main/socketio-engine-parity.test.ts:81](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/socketio-engine-parity.test.ts#L81) | Unresolved argument of socket.io#Server |
| 52 | `SOCKETIO-004` | [tests/main/socketio-engine.test.ts:52](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/socketio-engine.test.ts#L52) | Unresolved argument of socket.io#Server |
| 53 | `SOCKETIO-004` | [tests/main/socketio-engine.test.ts:201](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/socketio-engine.test.ts#L201) | Unresolved argument of socket.io#Server |
| 54 | `SOCKETIO-004` | [tests/main/socketio-server-disconnect.test.ts:41](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/socketio-server-disconnect.test.ts#L41) | Unresolved argument of socket.io#Server |
| 55 | `SOCKETIO-009` | [tests/main/socketio-client-versions.test.ts:63](https://github.com/apinizer/testnizer/blob/e272c748970af1e17a36db9336e8855bc398643d/tests/main/socketio-client-versions.test.ts#L63) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.2 | 0 | 5,051 | 0 | 1,315 |
| `vitest` | 3.2.4 | 0 | 0 | 0 | 2,482 |
| `react` | 19.2.4 | 0 | 924 | 3 | 0 |
| `jose` | 6.2.3 | 0 | 50 | 20 | 1 |
| `zustand` | 5.0.12 | 0 | 68 | 0 | 0 |
| `axios` | 1.20.0 | 0 | 24 | 8 | 0 |
| `react-dom` | 19.2.4 | 0 | 4 | 10 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 14 | 0 |
| `graphql` | 16.13.2 | 0 | 0 | 0 | 9 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `astro` | 5.18.1 | 0 | 0 | 0 | 5 |
| `playwright` | 1.59.1 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2, 4.2.4 | 0 | 0 | 0 | 0 |
| `vite` | 7.3.7 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **6,121** | **55** | **3,818** |

<details>
<summary>Results by rule (67 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ASTRO-002`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 0 | 0 | 2 |
| [`ASTRO-007`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/config/index.ts#L11-L17) | 0 | 0 | 0 | 1 |
| [`ASTRO-010`](https://github.com/withastro/astro/blob/e5cd3347b605d598d50995825f7eb149937fc3e8/packages/astro/src/content/runtime.ts#L882-L892) | 0 | 0 | 0 | 2 |
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 8 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 3 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 3 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 3 | 2 | 0 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 1 | 0 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 2 | 0 | 0 |
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-021`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/execute.ts#L725-L752) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-022`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/execution/ExecutionArgs.ts#L23-L27) | 0 | 0 | 0 | 1 |
| [`GRAPHQL-023`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L232-L248) | 0 | 0 | 0 | 2 |
| [`GRAPHQL-028`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/graphql.ts#L164-L167) | 0 | 0 | 0 | 2 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 4 | 0 |
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 2 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 1 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 3 | 0 |
| [`JOSE-006`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/local.ts#L165-L176) | 0 | 0 | 2 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 2 | 2 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 4 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 0 | 2 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 45 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 2 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 144 | 2 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 1 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 215 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 105 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 457 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 3 | 10 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 13 | 0 |
| [`SOCKETIO-009`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/namespace.ts#L219-L227) | 0 | 0 | 1 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1,271 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 44 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1,271 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 44 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 1,271 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 44 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 578 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 525 | 0 | 0 |
| [`TLR-012`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 3 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 1,271 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 44 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 45 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1,379 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 170 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 869 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 19 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 34 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 34 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `astro` 5.18.1 (rules cover 7.x), `graphql` 16.13.2 (rules cover 17.x), `vite` 7.3.7 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x).
- **No matching code.** The rules for `playwright`, `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 135 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@astrojs/check`, `@astrojs/mdx`, `@astrojs/sitemap`, `@electron-toolkit/preload`, `@electron-toolkit/utils`, `@electron/notarize`, `@eslint/js`, `@grpc/grpc-js`, `@grpc/proto-loader`, `@modelcontextprotocol/client`, `@modelcontextprotocol/node`, `@modelcontextprotocol/sdk`, `@modelcontextprotocol/server`, `@modelcontextprotocol/server-legacy`, `@monaco-editor/react`, `@noble/hashes`, `@peculiar/x509`, `@playwright/test`, `@radix-ui/react-accordion`, `@radix-ui/react-checkbox`, `@radix-ui/react-context-menu`, `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-popover`, `@radix-ui/react-scroll-area`, `@radix-ui/react-select`, `@radix-ui/react-separator`, `@radix-ui/react-switch`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@readme/openapi-parser`, `@tailwindcss/typography`, `@tailwindcss/vite`, `@tanstack/react-virtual`, `@testing-library/jest-dom`, `@types/better-sqlite3`, `@types/chai`, `@types/crypto-js`, `@types/js-yaml`, `@types/node`, `@types/node-forge`, `@types/qrcode-generator`, `@types/react`, `@types/react-dom`, `@types/tough-cookie`, `@types/ws`, `@usebruno/filestore`, `@vitest/coverage-v8`, `@xmldom/xmldom`, `aedes`, `ajv`, `archiver`, `archiver-utils`, `async`, `autoprefixer`, `axios-ntlm`, `better-sqlite3`, `buffer-crc32`, `chai`, `cheerio`, `class-variance-authority`, `clsx`, `cmdk`, `crypto-js`, `csv-parse`, `diff`, `electron`, `electron-builder`, `electron-log`, `electron-store`, `electron-updater`, `electron-vite`, `electron-window-state`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eventsource`, `fast-xml-parser`, `graphql-ws`, `handlebars`, `https-proxy-agent`, `husky`, `jks-js`, `js-yaml`, `jsdom`, `jsonpath-plus`, `jsqr`, `license-checker`, `lint-staged`, `lodash`, `lucide-react`, `moment`, `monaco-editor`, `mqtt`, `node-forge`, `png2icons`, `postcss`, `postman-collection`, `prettier`, `protobufjs`, `qrcode-generator`, `react-markdown`, `react-resizable-panels`, `readable-stream`, `readdir-glob`, `reflect-metadata`, `remark-gfm`, `rollup-plugin-visualizer`, `sharp`, `shiki`, `simple-git`, `soap`, `socket.io-client`, `socket.io-client-v2`, `sonner`, `tailwind-merge`, `tar-stream`, `tough-cookie`, `tv4`, `typescript`, `typescript-eslint`, `undici`, `uuid`, `ws`, `wsse`, `xml-crypto`, `xml-encryption`, `xml2js`, `xpath`, `xslt-processor`, `yauzl`, `zip-stream`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/apinizer/testnizer.git
cd testnizer
git checkout e272c748970af1e17a36db9336e8855bc398643d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
