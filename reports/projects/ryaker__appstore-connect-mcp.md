# ryaker/appstore-connect-mcp

The scan reported no problems. 15 of the 99 checks stayed open.

| | |
|---|---|
| Project | [ryaker/appstore-connect-mcp](https://github.com/ryaker/appstore-connect-mcp), "Apple Store Connect MCP Server with OAuth authentication support for Claude Desktop/iOS" |
| Commit | [`85789fb`](https://github.com/ryaker/appstore-connect-mcp/tree/85789fbd8b8e7755120f8f61b94a02fd8e6dca68) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 42 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 99 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 59 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 25 | The rule does not concern this place or the installed version |
| **Total** | **99** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ryaker__appstore-connect-mcp.csv](ryaker__appstore-connect-mcp.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 6 | It is added in a way that the source does not show completely. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `CORS-002` | [src/transport/HttpSSETransport.ts:46](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/transport/HttpSSETransport.ts#L46) | Cannot verify cors#default origin |
| 2 | `CORS-002` | [src/transport/HttpTransport.ts:82](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/transport/HttpTransport.ts#L82) | Cannot verify cors#default origin |
| 3 | `JWT-002` | [src/appstore-client.ts:84](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/appstore-client.ts#L84) | Unresolved argument of jsonwebtoken#default.sign |
| 4 | `JWT-002` | [src/services/AppStoreConnectService.ts:45](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/services/AppStoreConnectService.ts#L45) | Unresolved argument of jsonwebtoken#default.sign |
| 5 | `JWT-002` | [src/services/auth.ts:11](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/services/auth.ts#L11) | Unresolved argument of jsonwebtoken#default.sign |
| 6 | `JWT-002` | [test-all-tools.js:18](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/test-all-tools.js#L18) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-002` | [test-jwt.js:22](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/test-jwt.js#L22) | Unresolved argument of jsonwebtoken#default.sign |
| 8 | `JWT-002` | [test-new-tools.js:35](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/test-new-tools.js#L35) | Unresolved argument of jsonwebtoken#default.sign |
| 9 | `JWT-003` | [src/auth/OAuth2Authenticator.ts:127](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/auth/OAuth2Authenticator.ts#L127) | Unresolved argument of jsonwebtoken#default.verify |
| 10 | `SUPABASE-002` | [src/MCPServer.ts:35](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/MCPServer.ts#L35) | A condition decides whether @supabase/supabase-js#createClient runs |
| 11 | `SUPABASE-002` | [src/transport/HttpSSETransport.ts:34](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/transport/HttpSSETransport.ts#L34) | A condition decides whether @supabase/supabase-js#createClient runs |
| 12 | `SUPABASE-003` | [src/MCPServer.ts:35](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/MCPServer.ts#L35) | A condition decides whether @supabase/supabase-js#createClient runs |
| 13 | `SUPABASE-003` | [src/transport/HttpSSETransport.ts:34](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/transport/HttpSSETransport.ts#L34) | A condition decides whether @supabase/supabase-js#createClient runs |
| 14 | `SUPABASE-006` | [src/MCPServer.ts:35](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/MCPServer.ts#L35) | A condition decides whether @supabase/supabase-js#createClient runs |
| 15 | `SUPABASE-006` | [src/transport/HttpSSETransport.ts:34](https://github.com/ryaker/appstore-connect-mcp/blob/85789fbd8b8e7755120f8f61b94a02fd8e6dca68/src/transport/HttpSSETransport.ts#L34) | A condition decides whether @supabase/supabase-js#createClient runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jsonwebtoken` | 9.0.2 | 0 | 48 | 7 | 2 |
| `helmet` | 7.2.0 | 0 | 0 | 0 | 15 |
| `axios` | 1.11.0 | 0 | 7 | 0 | 3 |
| `@supabase/supabase-js` | 2.57.2 | 0 | 1 | 6 | 0 |
| `cors` | 2.8.5 | 0 | 3 | 2 | 0 |
| `express` | 4.21.2 | 0 | 0 | 0 | 5 |
| **Total** | | **0** | **59** | **15** | **25** |

<details>
<summary>Results by rule (49 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 1 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 2 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 2 | 0 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 2 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-001`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/package.json#L34-L36) | 0 | 1 | 0 | 0 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 2 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 2 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 3 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 0 | 0 | 1 |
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
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 6 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 6 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 0 | 1 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 6 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 6 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 6 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 6 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 6 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 1 | 0 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 1 | 0 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 6 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 1 | 0 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 1 | 0 | 0 |
| [`SUPABASE-001`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/package.json#L174-L176) | 0 | 1 | 0 | 0 |
| [`SUPABASE-002`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L253-L268) | 0 | 0 | 2 | 0 |
| [`SUPABASE-003`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/SupabaseClient.ts#L323-L324) | 0 | 0 | 2 | 0 |
| [`SUPABASE-006`](https://github.com/supabase/supabase-js/blob/89a9ba91d9a428db76e763c4b14c0a0991ad6dd4/packages/core/supabase-js/src/lib/helpers.ts#L35-L53) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `express` 4.21.2 (rules cover 5.x), `helmet` 7.2.0 (rules cover 9.x).
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@types/cors`, `@types/express`, `@types/jsonwebtoken`, `@types/node`, `@types/node-fetch`, `@vercel/node`, `dotenv`, `express-rate-limit`, `jwks-rsa`, `node-fetch`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ryaker/appstore-connect-mcp.git
cd appstore-connect-mcp
git checkout 85789fbd8b8e7755120f8f61b94a02fd8e6dca68
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
