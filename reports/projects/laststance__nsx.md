# laststance/nsx

The scan reported 1 warning. The review confirmed it.

| | |
|---|---|
| Project | [laststance/nsx](https://github.com/laststance/nsx), "Auto post of web page list you read that day." |
| Commit | [`5715160`](https://github.com/laststance/nsx/tree/5715160cb2453dc9568efc331ae350b4b6170207) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 286 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,071 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 1 | Code Assist found that the code breaks the rule |
| Passed | 890 | The code follows the rule |
| Open | 61 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 119 | The rule does not concern this place or the installed version |
| **Total** | **1,071** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [laststance__nsx.csv](laststance__nsx.csv).

## Findings

### 1. Warning: `SENTRY-NODE-009`, 1 place

| | |
|---|---|
| Rule | `SENTRY-NODE-009` ([source](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/server-utils/src/integrations/express/error-handler.ts#L75-L79)) |
| Severity | Warning |
| Library | `@sentry/node` 11.29.0 |
| Review | Confirmed by reading the code |

**Problem.** The framework error-handler setup helpers are deprecated in v11: expressIntegration(), fastifyIntegration(), koaIntegration() and hapiIntegration() capture route errors themselves. They still work but are documented for removal in the next major version.

**Fix.** Remove the setup*ErrorHandler call and configure expressIntegration({ shouldHandleError }) or fastifyIntegration({ shouldHandleError }) instead; keep your own middleware only for non-Sentry error responses.

<details>
<summary>The place</summary>

- [server/lib/sentry.ts:66](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/lib/sentry.ts#L66)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 32 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 29 | It is added in a way that the source does not show completely. |
| **Total** | **61** | |

<details>
<summary>All 61 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `AXIOS-006` | [browser-extension/src/entrypoints/popup/App.tsx:102](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/browser-extension/src/entrypoints/popup/App.tsx#L102) | Cannot verify axios#default.get baseUrl, withXsrfToken |
| 2 | `AXIOS-007` | [browser-extension/src/entrypoints/popup/App.tsx:196](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/browser-extension/src/entrypoints/popup/App.tsx#L196) | Cannot verify axios#default.post baseUrl, withXsrfToken |
| 3 | `AXIOS-009` | [browser-extension/src/entrypoints/popup/App.tsx:102](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/browser-extension/src/entrypoints/popup/App.tsx#L102) | Cannot verify axios#default.get transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyInterceptor |
| 4 | `AXIOS-010` | [browser-extension/src/entrypoints/popup/App.tsx:196](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/browser-extension/src/entrypoints/popup/App.tsx#L196) | Cannot verify axios#default.post transitional.silentJSONParsing, transitional.forcedJSONParsing, transitional.clarifyTimeoutError, transitional.legacyIntercepto |
| 5 | `AXIOS-012` | [browser-extension/src/entrypoints/popup/App.tsx:102](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/browser-extension/src/entrypoints/popup/App.tsx#L102) | Cannot verify axios#default.get validateStatus |
| 6 | `AXIOS-013` | [browser-extension/src/entrypoints/popup/App.tsx:196](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/browser-extension/src/entrypoints/popup/App.tsx#L196) | Cannot verify axios#default.post validateStatus |
| 7 | `CORS-002` | [server/index.ts:76](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L76) | Cannot verify cors#default origin |
| 8 | `EXPRESS-001` | [server/index.ts:101](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L101) | A condition decides whether express#default.static runs |
| 9 | `EXPRESS-001` | [server/index.ts:102](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L102) | A condition decides whether express#default.static runs |
| 10 | `EXPRESS-005` | [server/index.ts:62](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L62) | A condition decides whether express#default runs |
| 11 | `EXPRESS-005` | [server/index.ts:87](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L87) | Unresolved condition argument of express#default |
| 12 | `EXPRESS-005` | [server/index.ts:101](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L101) | A condition decides whether express#default runs |
| 13 | `EXPRESS-005` | [server/index.ts:102](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L102) | A condition decides whether express#default runs |
| 14 | `EXPRESS-007` | [server/routes/post.ts:51](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/post.ts#L51) | A condition decides whether express#default.Router runs |
| 15 | `EXPRESS-007` | [server/routes/post.ts:64](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/post.ts#L64) | A condition decides whether express#default.Router runs |
| 16 | `EXPRESS-007` | [server/routes/post.ts:72](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/post.ts#L72) | A condition decides whether express#default.Router runs |
| 17 | `EXPRESS-007` | [server/routes/post.ts:75](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/post.ts#L75) | A condition decides whether express#default.Router runs |
| 18 | `EXPRESS-007` | [server/routes/post.ts:97](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/post.ts#L97) | A condition decides whether express#default.Router runs |
| 19 | `EXPRESS-007` | [server/routes/post.ts:102](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/post.ts#L102) | A condition decides whether express#default.Router runs |
| 20 | `EXPRESS-007` | [server/routes/post.ts:154](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/post.ts#L154) | A condition decides whether express#default.Router runs |
| 21 | `EXPRESS-007` | [server/routes/post.ts:157](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/post.ts#L157) | A condition decides whether express#default.Router runs |
| 22 | `EXPRESS-007` | [server/routes/post.ts:188](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/post.ts#L188) | A condition decides whether express#default.Router runs |
| 23 | `EXPRESS-007` | [server/routes/post.ts:191](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/post.ts#L191) | A condition decides whether express#default.Router runs |
| 24 | `EXPRESS-007` | [server/routes/stock.ts:221](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/stock.ts#L221) | A condition decides whether express#default.Router runs |
| 25 | `EXPRESS-007` | [server/routes/stock.ts:226](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/stock.ts#L226) | A condition decides whether express#default.Router runs |
| 26 | `EXPRESS-007` | [server/routes/tweet.ts:164](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/tweet.ts#L164) | A condition decides whether express#default.Router runs |
| 27 | `EXPRESS-007` | [server/routes/tweet.ts:169](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/tweet.ts#L169) | A condition decides whether express#default.Router runs |
| 28 | `EXPRESS-007` | [server/routes/user.ts:281](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/user.ts#L281) | A condition decides whether express#default.Router runs |
| 29 | `EXPRESS-007` | [server/routes/user.ts:294](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/user.ts#L294) | A condition decides whether express#default.Router runs |
| 30 | `EXPRESS-007` | [server/routes/user.ts:296](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/user.ts#L296) | A condition decides whether express#default.Router runs |
| 31 | `EXPRESS-007` | [server/routes/user.ts:311](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/user.ts#L311) | A condition decides whether express#default.Router runs |
| 32 | `EXPRESS-007` | [server/routes/user.ts:341](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/user.ts#L341) | A condition decides whether express#default.Router runs |
| 33 | `EXPRESS-014` | [server/index.ts:106](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L106) | A condition decides whether express#default runs |
| 34 | `EXPRESS-019` | [server/index.ts:101](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L101) | A condition decides whether express#default.static runs |
| 35 | `EXPRESS-019` | [server/index.ts:102](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L102) | A condition decides whether express#default.static runs |
| 36 | `EXPRESS-021` | [server/index.ts:106](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L106) | A condition decides whether express#default runs |
| 37 | `EXPRESS-022` | [server/index.ts:105](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/index.ts#L105) | A condition decides whether express#default runs |
| 38 | `EXPRESS-022` | [server/routes/personalAccessToken.ts:217](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/personalAccessToken.ts#L217) | Unresolved argument of express#default.Router |
| 39 | `EXPRESS-022` | [server/routes/translate.ts:54](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/translate.ts#L54) | Unresolved argument of express#default.Router |
| 40 | `EXPRESS-022` | [server/routes/user.ts:182](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/user.ts#L182) | Unresolved argument of express#default.Router |
| 41 | `EXPRESS-022` | [server/routes/user.ts:184](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/user.ts#L184) | Unresolved argument of express#default.Router |
| 42 | `EXPRESS-022` | [server/routes/user.ts:304](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/user.ts#L304) | Unresolved argument of express#default.Router |
| 43 | `EXPRESS-022` | [server/routes/user.ts:334](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/routes/user.ts#L334) | Unresolved argument of express#default.Router |
| 44 | `JWT-002` | [e2e/admin/authentication.spec.ts:110](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/e2e/admin/authentication.spec.ts#L110) | Unresolved argument of jsonwebtoken#default.sign |
| 45 | `JWT-002` | [server/lib/JWT.ts:109](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/lib/JWT.ts#L109) | Unresolved argument of jsonwebtoken#default.sign |
| 46 | `JWT-002` | [server/lib/JWT.ts:129](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/lib/JWT.ts#L129) | Unresolved argument of jsonwebtoken#default.sign |
| 47 | `JWT-003` | [server/lib/JWT.ts:151](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/lib/JWT.ts#L151) | Unresolved argument of jsonwebtoken#default.verify |
| 48 | `JWT-003` | [server/lib/JWT.ts:175](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/lib/JWT.ts#L175) | Unresolved argument of jsonwebtoken#default.verify |
| 49 | `JWT-004` | [server/lib/JWT.ts:151](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/lib/JWT.ts#L151) | Unresolved argument of jsonwebtoken#default.verify |
| 50 | `JWT-004` | [server/lib/JWT.ts:175](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/lib/JWT.ts#L175) | Unresolved argument of jsonwebtoken#default.verify |
| 51 | `PINO-011` | [server/lib/Logger.ts:188](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/server/lib/Logger.ts#L188) | Cannot verify pino#default redact.paths |
| 52 | `REACT-018` | [src/hooks/useUpdateEffect.ts:11](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/src/hooks/useUpdateEffect.ts#L11) | Unresolved argument of react#useEffect |
| 53 | `RTK-001` | [src/redux/store.ts:42](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/src/redux/store.ts#L42) | Cannot verify @reduxjs/toolkit#configureStore reducer |
| 54 | `RTK-009` | [src/redux/adminSlice.ts:21](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/src/redux/adminSlice.ts#L21) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 55 | `RTK-009` | [src/redux/draftSlice.ts:16](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/src/redux/draftSlice.ts#L16) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 56 | `RTK-009` | [src/redux/pagenationSlice.ts:19](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/src/redux/pagenationSlice.ts#L19) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 57 | `RTK-009` | [src/redux/sidebarSlice.ts:13](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/src/redux/sidebarSlice.ts#L13) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 58 | `RTK-009` | [src/redux/snackbarSlice.ts:21](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/src/redux/snackbarSlice.ts#L21) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 59 | `RTK-009` | [src/redux/themeSlice.ts:16](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/src/redux/themeSlice.ts#L16) | Cannot verify @reduxjs/toolkit#createSlice initialState |
| 60 | `RTK-015` | [src/redux/store.ts:42](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/src/redux/store.ts#L42) | Cannot verify @reduxjs/toolkit#configureStore devTools |
| 61 | `RTK-016` | [src/redux/API.ts:56](https://github.com/laststance/nsx/blob/5715160cb2453dc9568efc331ae350b4b6170207/src/redux/API.ts#L56) | Cannot verify @reduxjs/toolkit/query/react#createApi baseQuery |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@testing-library/react` | 16.3.3 | 0 | 345 | 0 | 97 |
| `@testing-library/user-event` | 14.6.15 | 0 | 186 | 0 | 0 |
| `express` | 5.3.0 | 0 | 81 | 36 | 1 |
| `react` | 19.3.1 | 0 | 87 | 1 | 0 |
| `react-hook-form` | 7.94.0 | 0 | 65 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 27 | 7 | 14 |
| `@reduxjs/toolkit` | 2.16.0 | 0 | 22 | 9 | 0 |
| `zod` | 4.6.7 | 0 | 18 | 0 | 0 |
| `@prisma/client` | 7.10.1 | 0 | 14 | 0 | 0 |
| `helmet` | 9.0.0 | 0 | 14 | 0 | 0 |
| `axios` | 1.22.0 | 0 | 4 | 6 | 2 |
| `vitest` | 5.1.2 | 0 | 11 | 0 | 0 |
| `pino` | 10.4.0 | 0 | 2 | 1 | 4 |
| `@vitejs/plugin-react` | 6.4.0 | 0 | 5 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 5 | 0 | 0 |
| `@sentry/node` | 11.29.0 | 1 | 1 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 1 | 1 | 0 |
| `openai` | 7.80.0 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `mysql2` | 3.27.0 | 0 | 0 | 0 | 0 |
| `react-router` | 8.5.5 | 0 | 0 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.3.5 | 0 | 0 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 0 | 0 | 0 |
| **Total** | | **1** | **890** | **61** | **119** |

<details>
<summary>Results by rule (115 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-003`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L326-L365) | 0 | 3 | 0 | 0 |
| [`AXIOS-006`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 0 | 1 | 0 |
| [`AXIOS-007`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 1 | 0 |
| [`AXIOS-009`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 0 |
| [`AXIOS-010`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 0 | 1 | 1 |
| [`AXIOS-012`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 0 |
| [`AXIOS-013`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 1 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 1 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 0 | 2 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 7 | 4 | 1 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 47 | 19 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 1 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 2 | 0 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 1 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 27 | 7 | 0 |
| [`HELMET-002`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L352-L358) | 0 | 1 | 0 | 0 |
| [`HELMET-005`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L186-L190) | 0 | 1 | 0 | 0 |
| [`HELMET-006`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L205-L209) | 0 | 1 | 0 | 0 |
| [`HELMET-007`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L227-L231) | 0 | 1 | 0 | 0 |
| [`HELMET-008`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L246-L250) | 0 | 1 | 0 | 0 |
| [`HELMET-009`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L266-L270) | 0 | 1 | 0 | 0 |
| [`HELMET-010`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L284-L291) | 0 | 1 | 0 | 0 |
| [`HELMET-011`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L309-L313) | 0 | 1 | 0 | 0 |
| [`HELMET-012`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L329-L333) | 0 | 1 | 0 | 0 |
| [`HELMET-013`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L314-L327) | 0 | 1 | 0 | 0 |
| [`HELMET-014`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L251-L264) | 0 | 1 | 0 | 0 |
| [`HELMET-015`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L161-L172) | 0 | 1 | 0 | 0 |
| [`HELMET-016`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L210-L225) | 0 | 1 | 0 | 0 |
| [`HELMET-017`](https://github.com/helmetjs/helmet/blob/53ad221cd2c9e888b44ce5bc550c3b208fa02bed/index.ts#L334-L347) | 0 | 1 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 4 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 1 | 3 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 4 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 4 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 3 | 0 | 1 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 2 | 0 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 0 | 2 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 3 | 0 | 1 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 3 | 0 | 1 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 0 | 2 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 0 | 2 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 3 | 0 | 1 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 0 | 2 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 0 | 2 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 1 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 1 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 0 | 1 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 0 | 1 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 1 | 0 |
| [`PRISMA-011`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L239-L266) | 0 | 2 | 0 | 0 |
| [`PRISMA-012`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L280) | 0 | 2 | 0 | 0 |
| [`PRISMA-015`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L268-L277) | 0 | 2 | 0 | 0 |
| [`PRISMA-016`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L199-L215) | 0 | 2 | 0 | 0 |
| [`PRISMA-017`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L179-L198) | 0 | 2 | 0 | 0 |
| [`PRISMA-018`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L39-L55) | 0 | 2 | 0 | 0 |
| [`PRISMA-019`](https://github.com/prisma/orm/blob/97ea359250335c1a174504c9b2b7e5fe030ab937/packages/client/src/runtime/utils/validatePrismaClientOptions.ts#L143-L150) | 0 | 2 | 0 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 64 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 10 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 13 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 5 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 13 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 13 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 13 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 13 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 13 | 0 | 0 |
| [`RTK-001`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L148-L151) | 0 | 0 | 1 | 0 |
| [`RTK-002`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L153-L159) | 0 | 1 | 0 | 0 |
| [`RTK-003`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L211-L217) | 0 | 1 | 0 | 0 |
| [`RTK-004`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L676-L681) | 0 | 6 | 0 | 0 |
| [`RTK-008`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L584-L587) | 0 | 6 | 0 | 0 |
| [`RTK-009`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L589-L598) | 0 | 0 | 6 | 0 |
| [`RTK-010`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/createSlice.ts#L217-L219) | 0 | 6 | 0 | 0 |
| [`RTK-013`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/createApi.ts#L460-L527) | 0 | 1 | 0 | 0 |
| [`RTK-014`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L40-L94) | 0 | 1 | 0 | 0 |
| [`RTK-015`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/configureStore.ts#L62-L67) | 0 | 0 | 1 | 0 |
| [`RTK-016`](https://github.com/reduxjs/redux-toolkit/blob/78e9a12f1176e2eace65731f76f9ef7168e881cb/packages/toolkit/src/query/core/buildThunks.ts#L728-L738) | 0 | 0 | 1 | 0 |
| [`SENTRY-NODE-007`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/MIGRATION.md#L1543-L1565) | 0 | 1 | 0 | 0 |
| [`SENTRY-NODE-009`](https://github.com/getsentry/sentry-javascript/blob/5de8a7284fa68d83585022218b1a2d69db575441/packages/server-utils/src/integrations/express/error-handler.ts#L75-L79) | 1 | 0 | 0 | 0 |
| [`TLR-001`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 96 | 0 | 0 |
| [`TLR-002`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L331) | 0 | 1 | 0 | 0 |
| [`TLR-005`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 96 | 0 | 0 |
| [`TLR-006`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L253-L257) | 0 | 1 | 0 | 0 |
| [`TLR-007`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L258-L267) | 0 | 0 | 0 | 96 |
| [`TLR-008`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L333-L341) | 0 | 0 | 0 | 1 |
| [`TLR-009`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 6 | 0 | 0 |
| [`TLR-011`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L369-L371) | 0 | 48 | 0 | 0 |
| [`TLR-014`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L238-L251) | 0 | 96 | 0 | 0 |
| [`TLR-015`](https://github.com/testing-library/react-testing-library/blob/20ce75f2907ca0e5c5a8ae595c0e9a4e368c7800/src/pure.js#L330-L341) | 0 | 1 | 0 | 0 |
| [`TLUE-010`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 42 | 0 | 0 |
| [`TLUE-011`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/api.ts#L7-L24) | 0 | 20 | 0 | 0 |
| [`TLUE-012`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 17 | 0 | 0 |
| [`TLUE-022`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/clear.ts#L5-L8) | 0 | 4 | 0 | 0 |
| [`TLUE-023`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L13-L23) | 0 | 17 | 0 | 0 |
| [`TLUE-027`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/options.ts#L76-L85) | 0 | 24 | 0 | 0 |
| [`TLUE-028`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/setup/setup.ts#L84-L94) | 0 | 24 | 0 | 0 |
| [`TLUE-029`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/utility/type.ts#L6-L23) | 0 | 17 | 0 | 0 |
| [`TLUE-030`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/click.ts#L4-L12) | 0 | 20 | 0 | 0 |
| [`TLUE-031`](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/src/convenience/tab.ts#L3-L18) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 8 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 8 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `cookie-parser`, `mysql2`, `react-router`, `rxjs`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 116 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@atproto/api`, `@chromatic-com/storybook`, `@eslint/eslintrc`, `@eslint/js`, `@faker-js/faker`, `@heroicons/react`, `@hookform/resolvers`, `@laststance/react-next-eslint-plugin`, `@playwright/test`, `@prisma/adapter-mariadb`, `@redocly/cli`, `@sentry/react`, `@sentry/vite-plugin`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-vitest`, `@storybook/react-vite`, `@tailwindcss/forms`, `@tailwindcss/postcss`, `@tailwindcss/typography`, `@testing-library/dom`, `@testing-library/jest-dom`, `@types/bcrypt`, `@types/body-parser`, `@types/chrome`, `@types/compression`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/http-errors`, `@types/jsonwebtoken`, `@types/morgan`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/react-helmet`, `@types/webextension-polyfill`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@typescript/native`, `@vitejs/plugin-react-swc`, `@vitest/browser`, `@vitest/coverage-v8`, `@vitest/ui`, `@wxt-dev/module-react`, `all-contributors-cli`, `autoprefixer`, `bcrypt`, `body-parser`, `chalk`, `clsx`, `code-inspector-plugin`, `compression`, `concurrently`, `cron`, `cross-env`, `dexie`, `dotenv`, `dotenv-cli`, `dotenv-webpack`, `esbuild`, `eslint`, `eslint-config-ts-prefixer`, `eslint-import-resolver-node`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-sort-keys-fix`, `eslint-plugin-storybook`, `express-rate-limit`, `happy-dom`, `http-errors`, `husky`, `jsdom`, `knip`, `lint-staged`, `lodash`, `lucide-react`, `morgan`, `msw`, `msw-storybook-addon`, `node-fetch`, `nodemon`, `npm-run-all`, `pm2`, `postcss`, `postcss-loader`, `prettier`, `prettier-plugin-tailwindcss`, `prisma`, `prom-client`, `rambda`, `react-ga4`, `react-helmet`, `react-markdown`, `react-redux`, `react-spinners`, `redux`, `redux-persist`, `rehype-raw`, `remark-breaks`, `remark-gfm`, `rimraf`, `storybook`, `tsx`, `typescript`, `vite-bundle-visualizer`, `vite-plugin-environment`, `vitest-matchmedia-mock`, `web-ext`, `web-vitals`, `webextension-polyfill`, `wxt`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/laststance/nsx.git
cd nsx
git checkout 5715160cb2453dc9568efc331ae350b4b6170207
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
