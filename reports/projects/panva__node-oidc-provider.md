# panva/node-oidc-provider

The scan reported no problems. 81 of the 549 checks stayed open.

| | |
|---|---|
| Project | [panva/node-oidc-provider](https://github.com/panva/node-oidc-provider), "OAuth 2.0 Authorization Server implementation for Node.js with OpenID Connect" |
| Commit | [`059f23e`](https://github.com/panva/node-oidc-provider/tree/059f23ee429aacd7d8968462a5ae168410de9d77) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 437 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 549 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 463 | The code follows the rule |
| Open | 81 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **549** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [panva__node-oidc-provider.csv](panva__node-oidc-provider.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 77 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **81** | |

<details>
<summary>All 81 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [example/express.js:23](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/example/express.js#L23) | Unresolved argument of express#default |
| 2 | `EXPRESS-005` | [example/express.js:43](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/example/express.js#L43) | Unresolved argument of express#default |
| 3 | `EXPRESS-005` | [example/express.js:62](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/example/express.js#L62) | Unresolved argument of express#default |
| 4 | `EXPRESS-005` | [test/test\_helper.js:531](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/test_helper.js#L531) | Unresolved argument of express#default |
| 5 | `EXPRESS-015` | [example/express.js:49](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/example/express.js#L49) | A condition decides whether express#default runs |
| 6 | `JOSE-002` | [lib/helpers/credential\_encryption.js:100](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/helpers/credential_encryption.js#L100) | Unresolved argument of jose#importJWK |
| 7 | `JOSE-002` | [lib/shared/attest\_client\_auth.js:108](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/shared/attest_client_auth.js#L108) | Unresolved argument of jose#importJWK |
| 8 | `JOSE-002` | [test/client\_auth/client\_auth.test.js:702](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L702) | Unresolved argument of jose#importJWK |
| 9 | `JOSE-002` | [test/client\_auth/client\_auth.test.js:1165](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1165) | Unresolved argument of jose#importJWK |
| 10 | `JOSE-002` | [test/client\_auth/client\_auth.test.js:1498](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1498) | A condition decides whether jose#importJWK runs |
| 11 | `JOSE-002` | [test/openid4vci/encryption.test.js:311](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/openid4vci/encryption.test.js#L311) | Unresolved argument of jose#importJWK |
| 12 | `JOSE-002` | [test/pushed\_authorization\_requests/pushed\_authorization\_requests.test.js:500](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/pushed_authorization_requests/pushed_authorization_requests.test.js#L500) | Unresolved argument of jose#importJWK |
| 13 | `JOSE-002` | [test/request/jwt\_request.test.js:367](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/request/jwt_request.test.js#L367) | Unresolved argument of jose#importJWK |
| 14 | `JOSE-002` | [test/request/jwt\_request.test.js:396](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/request/jwt_request.test.js#L396) | Unresolved argument of jose#importJWK |
| 15 | `JOSE-002` | [test/request/jwt\_request.test.js:423](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/request/jwt_request.test.js#L423) | Unresolved argument of jose#importJWK |
| 16 | `JOSE-002` | [test/request/jwt\_request.test.js:871](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/request/jwt_request.test.js#L871) | Unresolved argument of jose#importJWK |
| 17 | `JOSE-002` | [test/rich\_authorization\_requests/rich\_authorization\_requests.test.js:297](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/rich_authorization_requests/rich_authorization_requests.test.js#L297) | Unresolved argument of jose#importJWK |
| 18 | `JOSE-003` | [lib/helpers/jwt.js:54](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/helpers/jwt.js#L54) | Unresolved argument of jose#CompactSign |
| 19 | `JOSE-004` | [lib/helpers/jwt.js:196](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/helpers/jwt.js#L196) | Unresolved argument of jose#CompactEncrypt |
| 20 | `JOSE-004` | [test/encryption/encryption.test.js:191](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/encryption/encryption.test.js#L191) | Unresolved argument of jose#CompactEncrypt |
| 21 | `JOSE-004` | [test/encryption/encryption.test.js:222](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/encryption/encryption.test.js#L222) | Unresolved argument of jose#CompactEncrypt |
| 22 | `JOSE-004` | [test/encryption/encryption.test.js:260](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/encryption/encryption.test.js#L260) | Unresolved argument of jose#CompactEncrypt |
| 23 | `JOSE-004` | [test/encryption/encryption.test.js:301](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/encryption/encryption.test.js#L301) | Unresolved argument of jose#CompactEncrypt |
| 24 | `JOSE-004` | [test/encryption/encryption.test.js:383](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/encryption/encryption.test.js#L383) | Unresolved argument of jose#CompactEncrypt |
| 25 | `JOSE-004` | [test/encryption/encryption.test.js:419](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/encryption/encryption.test.js#L419) | Unresolved argument of jose#CompactEncrypt |
| 26 | `JOSE-004` | [test/encryption/encryption.test.js:483](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/encryption/encryption.test.js#L483) | Unresolved argument of jose#CompactEncrypt |
| 27 | `JOSE-004` | [test/encryption/encryption.test.js:519](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/encryption/encryption.test.js#L519) | Unresolved argument of jose#CompactEncrypt |
| 28 | `JOSE-004` | [test/openid4vci/encryption.test.js:243](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/openid4vci/encryption.test.js#L243) | Unresolved argument of jose#CompactEncrypt |
| 29 | `JOSE-005` | [lib/actions/credential.js:79](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/actions/credential.js#L79) | Unresolved argument of jose#decodeJwt |
| 30 | `JOSE-005` | [lib/helpers/check\_attest\_binding.js:6](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/helpers/check_attest_binding.js#L6) | Unresolved argument of jose#decodeJwt |
| 31 | `JOSE-005` | [lib/helpers/jwt.js:78](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/helpers/jwt.js#L78) | Unresolved argument of jose#decodeJwt |
| 32 | `JOSE-005` | [lib/helpers/jwt.js:87](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/helpers/jwt.js#L87) | Unresolved argument of jose#decodeJwt |
| 33 | `JOSE-005` | [lib/helpers/jwt.js:183](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/helpers/jwt.js#L183) | Unresolved argument of jose#decodeJwt |
| 34 | `JOSE-005` | [lib/models/token\_helpers.js:41](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/models/token_helpers.js#L41) | Unresolved argument of jose#decodeJwt |
| 35 | `JOSE-005` | [lib/shared/attest\_client\_auth.js:42](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/shared/attest_client_auth.js#L42) | Unresolved argument of jose#decodeJwt |
| 36 | `JOSE-005` | [test/auth\_time/auth\_time.test.js:38](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/auth_time/auth_time.test.js#L38) | Unresolved argument of jose#decodeJwt |
| 37 | `JOSE-005` | [test/auth\_time/auth\_time.test.js:71](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/auth_time/auth_time.test.js#L71) | Unresolved argument of jose#decodeJwt |
| 38 | `JOSE-005` | [test/auth\_time/auth\_time.test.js:93](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/auth_time/auth_time.test.js#L93) | Unresolved argument of jose#decodeJwt |
| 39 | `JOSE-005` | [test/auth\_time/auth\_time.test.js:115](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/auth_time/auth_time.test.js#L115) | Unresolved argument of jose#decodeJwt |
| 40 | `JOSE-005` | [test/auth\_time/auth\_time.test.js:138](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/auth_time/auth_time.test.js#L138) | Unresolved argument of jose#decodeJwt |
| 41 | `JOSE-005` | [test/auth\_time/auth\_time.test.js:160](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/auth_time/auth_time.test.js#L160) | Unresolved argument of jose#decodeJwt |
| 42 | `JOSE-005` | [test/custom\_grants/grants/jwt\_bearer.js:78](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/custom_grants/grants/jwt_bearer.js#L78) | Unresolved argument of jose#decodeJwt |
| 43 | `JOSE-005` | [test/dpop/dpop.test.js:1184](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/dpop/dpop.test.js#L1184) | Unresolved argument of jose#decodeJwt |
| 44 | `JOSE-005` | [test/encryption/encryption.test.js:96](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/encryption/encryption.test.js#L96) | Unresolved argument of jose#decodeJwt |
| 45 | `JOSE-005` | [test/encryption/encryption.test.js:122](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/encryption/encryption.test.js#L122) | Unresolved argument of jose#decodeJwt |
| 46 | `JOSE-005` | [test/pushed\_authorization\_requests/pushed\_authorization\_requests.test.js:96](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/pushed_authorization_requests/pushed_authorization_requests.test.js#L96) | Unresolved argument of jose#decodeJwt |
| 47 | `JOSE-005` | [test/pushed\_authorization\_requests/pushed\_authorization\_requests.test.js:185](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/pushed_authorization_requests/pushed_authorization_requests.test.js#L185) | Unresolved argument of jose#decodeJwt |
| 48 | `JOSE-005` | [test/pushed\_authorization\_requests/pushed\_authorization\_requests.test.js:352](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/pushed_authorization_requests/pushed_authorization_requests.test.js#L352) | Unresolved argument of jose#decodeJwt |
| 49 | `JOSE-005` | [test/pushed\_authorization\_requests/pushed\_authorization\_requests.test.js:696](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/pushed_authorization_requests/pushed_authorization_requests.test.js#L696) | Unresolved argument of jose#decodeJwt |
| 50 | `JOSE-005` | [test/resource\_indicators/resource\_indicators.test.js:182](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/resource_indicators/resource_indicators.test.js#L182) | Unresolved argument of jose#decodeJwt |
| 51 | `JOSE-008` | [lib/actions/credential.js:280](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/actions/credential.js#L280) | Unresolved argument of jose#calculateJwkThumbprint |
| 52 | `JOSE-008` | [lib/helpers/check\_attest\_binding.js:7](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/helpers/check_attest_binding.js#L7) | Unresolved argument of jose#calculateJwkThumbprint |
| 53 | `JOSE-008` | [test/openid4vci/encryption.test.js:203](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/openid4vci/encryption.test.js#L203) | A condition decides whether jose#calculateJwkThumbprint runs |
| 54 | `JOSE-010` | [lib/helpers/credential\_encryption.js:100](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/helpers/credential_encryption.js#L100) | Cannot verify jose#importJWK alg |
| 55 | `JOSE-010` | [lib/shared/attest\_client\_auth.js:108](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/lib/shared/attest_client_auth.js#L108) | Cannot verify jose#importJWK alg |
| 56 | `JOSE-010` | [test/client\_auth/client\_auth.test.js:702](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L702) | Cannot verify jose#importJWK alg |
| 57 | `JOSE-010` | [test/client\_auth/client\_auth.test.js:1165](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1165) | Cannot verify jose#importJWK alg |
| 58 | `JOSE-010` | [test/client\_auth/client\_auth.test.js:1498](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1498) | A condition decides whether jose#importJWK runs |
| 59 | `JOSE-010` | [test/openid4vci/encryption.test.js:311](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/openid4vci/encryption.test.js#L311) | Cannot verify jose#importJWK alg |
| 60 | `JOSE-010` | [test/pushed\_authorization\_requests/pushed\_authorization\_requests.test.js:500](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/pushed_authorization_requests/pushed_authorization_requests.test.js#L500) | Cannot verify jose#importJWK alg |
| 61 | `JOSE-010` | [test/request/jwt\_request.test.js:367](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/request/jwt_request.test.js#L367) | Cannot verify jose#importJWK alg |
| 62 | `JOSE-010` | [test/request/jwt\_request.test.js:396](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/request/jwt_request.test.js#L396) | Cannot verify jose#importJWK alg |
| 63 | `JOSE-010` | [test/request/jwt\_request.test.js:423](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/request/jwt_request.test.js#L423) | Cannot verify jose#importJWK alg |
| 64 | `JOSE-010` | [test/request/jwt\_request.test.js:871](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/request/jwt_request.test.js#L871) | Cannot verify jose#importJWK alg |
| 65 | `JOSE-010` | [test/rich\_authorization\_requests/rich\_authorization\_requests.test.js:297](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/rich_authorization_requests/rich_authorization_requests.test.js#L297) | Cannot verify jose#importJWK alg |
| 66 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1707](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1707) | Unresolved argument of jose#SignJWT |
| 67 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1720](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1720) | Unresolved argument of jose#SignJWT |
| 68 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1733](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1733) | Unresolved argument of jose#SignJWT |
| 69 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1746](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1746) | Unresolved argument of jose#SignJWT |
| 70 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1759](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1759) | Unresolved argument of jose#SignJWT |
| 71 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1772](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1772) | Unresolved argument of jose#SignJWT |
| 72 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1785](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1785) | Unresolved argument of jose#SignJWT |
| 73 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1798](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1798) | Unresolved argument of jose#SignJWT |
| 74 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1948](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1948) | Unresolved argument of jose#SignJWT |
| 75 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1957](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1957) | Unresolved argument of jose#SignJWT |
| 76 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1966](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1966) | Unresolved argument of jose#SignJWT |
| 77 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1975](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1975) | Unresolved argument of jose#SignJWT |
| 78 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1984](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1984) | Unresolved argument of jose#SignJWT |
| 79 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:1993](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L1993) | Unresolved argument of jose#SignJWT |
| 80 | `JOSE-011` | [test/client\_auth/client\_auth.test.js:2002](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/client_auth/client_auth.test.js#L2002) | Unresolved argument of jose#SignJWT |
| 81 | `JOSE-011` | [test/openid4vci/openid4vci.test.js:96](https://github.com/panva/node-oidc-provider/blob/059f23ee429aacd7d8968462a5ae168410de9d77/test/openid4vci/openid4vci.test.js#L96) | Unresolved argument of jose#SignJWT |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `jose` | 6.3.1 | 0 | 352 | 76 | 1 |
| `helmet` | 9.0.0 | 0 | 70 | 0 | 0 |
| `supertest` | 7.3.2 | 0 | 38 | 0 | 0 |
| `express` | 5.3.0 | 0 | 3 | 5 | 4 |
| `fastify` | 5.12.10 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **463** | **81** | **5** |

<details>
<summary>Results by rule (37 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 0 | 4 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 2 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 2 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 0 | 1 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 1 | 0 | 0 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 5 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 5 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 5 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 5 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 5 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 5 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 5 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 5 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 5 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 5 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 5 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 5 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 5 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 5 | 0 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 12 | 0 |
| [`JOSE-003`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jws/flattened/sign.ts#L43-L46) | 0 | 0 | 1 | 0 |
| [`JOSE-004`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwe/flattened/encrypt.ts#L41-L44) | 0 | 0 | 10 | 0 |
| [`JOSE-005`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/util/decode_jwt.ts#L50-L58) | 0 | 0 | 22 | 0 |
| [`JOSE-007`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L439-L445) | 0 | 0 | 0 | 1 |
| [`JOSE-008`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwk/thumbprint.ts#L70-L74) | 0 | 9 | 3 | 0 |
| [`JOSE-009`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwks/remote.ts#L432-L436) | 0 | 1 | 0 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 12 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 50 | 16 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 226 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 66 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-002`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/agent.js#L26-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 21 | 0 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 5 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 6 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `fastify` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 26 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/parser`, `@biomejs/biome`, `@fastify/middie`, `@hapi/hapi`, `@koa/cors`, `@koa/ejs`, `@koa/router`, `base64url`, `debug`, `desm`, `eta`, `fast-check`, `jsesc`, `koa`, `koa-body`, `koa-mount`, `lodash`, `moment`, `nanoid`, `openid-client`, `quick-lru`, `raw-body`, `selfsigned`, `sinon`, `timekeeper`, `undici`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/panva/node-oidc-provider.git
cd node-oidc-provider
git checkout 059f23ee429aacd7d8968462a5ae168410de9d77
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
