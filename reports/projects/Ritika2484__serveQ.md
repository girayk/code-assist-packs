# Ritika2484/serveQ

The scan reported 2 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [Ritika2484/serveQ](https://github.com/Ritika2484/serveQ) |
| Commit | [`4ac0ce7`](https://github.com/Ritika2484/serveQ/tree/4ac0ce7831944f82c79ce60b09d1916a76dc2354) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 76 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 346 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 2 | Code Assist found that the code breaks the rule |
| Passed | 308 | The code follows the rule |
| Open | 25 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **346** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Ritika2484__serveQ.csv](Ritika2484__serveQ.csv).

## Findings

### 1. Warning: `MONGOOSE-009`, 2 places

| | |
|---|---|
| Rule | `MONGOOSE-009` ([source](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114)) |
| Severity | Warning |
| Library | `mongoose` 9.3.3 |
| Review | Confirmed by reading the code |

**Problem.** The `new` and `returnOriginal` options of findOneAndUpdate(), findByIdAndUpdate() and findOneAndReplace() are deprecated since Mongoose 9.2.0 and print a runtime deprecation warning.

**Fix.** Use returnDocument: 'after' (previously new: true / returnOriginal: false) or returnDocument: 'before'.

<details>
<summary>All 2 places</summary>

- [src/modules/auth/otp.controller.js:25](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/modules/auth/otp.controller.js#L25)
- [src/modules/wallet/wallet.controller.js:12](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/modules/wallet/wallet.controller.js#L12)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 15 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 10 | It is added in a way that the source does not show completely. |
| **Total** | **25** | |

<details>
<summary>All 25 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [app.js:79](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/app.js#L79) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [app.js:80](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/app.js#L80) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [app.js:81](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/app.js#L81) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [app.js:82](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/app.js#L82) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [app.js:83](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/app.js#L83) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [app.js:84](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/app.js#L84) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [app.js:85](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/app.js#L85) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [app.js:86](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/app.js#L86) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [app.js:87](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/app.js#L87) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:16](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/modules/auth/auth.routes.js#L16) | Unresolved argument of express#Router |
| 11 | `EXPRESS-022` | [src/modules/auth/auth.routes.js:20](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/modules/auth/auth.routes.js#L20) | Unresolved argument of express#Router |
| 12 | `JWT-002` | [src/modules/auth.utils.js:13](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/modules/auth.utils.js#L13) | Unresolved argument of jsonwebtoken#default.sign |
| 13 | `JWT-003` | [middleware/auth.middleware.js:23](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/middleware/auth.middleware.js#L23) | Unresolved argument of jsonwebtoken#default.verify |
| 14 | `JWT-003` | [src/queue/queue.controller.js:39](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/queue/queue.controller.js#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 15 | `JWT-004` | [middleware/auth.middleware.js:23](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/middleware/auth.middleware.js#L23) | Unresolved argument of jsonwebtoken#default.verify |
| 16 | `JWT-004` | [src/queue/queue.controller.js:39](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/queue/queue.controller.js#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 17 | `JWT-009` | [src/queue/queue.controller.js:39](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/queue/queue.controller.js#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 18 | `JWT-010` | [src/queue/queue.controller.js:39](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/queue/queue.controller.js#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 19 | `JWT-013` | [src/queue/queue.controller.js:39](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/queue/queue.controller.js#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 20 | `JWT-014` | [src/queue/queue.controller.js:39](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/queue/queue.controller.js#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 21 | `JWT-016` | [src/queue/queue.controller.js:39](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/queue/queue.controller.js#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 22 | `JWT-017` | [src/queue/queue.controller.js:39](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/queue/queue.controller.js#L39) | A condition decides whether jsonwebtoken#default.verify runs |
| 23 | `MONGOOSE-007` | [src/modules/auth/otp.controller.js:65](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/modules/auth/otp.controller.js#L65) | A condition decides whether mongoose#default.model runs |
| 24 | `MONGOOSE-007` | [src/queue/queue.service.js:148](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/src/queue/queue.service.js#L148) | A condition decides whether mongoose#default.model runs |
| 25 | `SOCKETIO-004` | [server.js:13](https://github.com/Ritika2484/serveQ/blob/4ac0ce7831944f82c79ce60b09d1916a76dc2354/server.js#L13) | Unresolved argument of socket.io#Server |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `mongoose` | 9.3.3 | 2 | 145 | 2 | 0 |
| `express` | 5.2.1 | 0 | 45 | 11 | 3 |
| `react` | 19.2.4 | 0 | 56 | 0 | 0 |
| `axios` | 1.13.6 | 0 | 39 | 0 | 1 |
| `jsonwebtoken` | 9.0.3 | 0 | 8 | 11 | 5 |
| `passport` | 0.7.0 | 0 | 8 | 0 | 0 |
| `@vitejs/plugin-react` | 6.0.1 | 0 | 4 | 0 | 2 |
| `cors` | 2.8.6 | 0 | 2 | 0 | 0 |
| `react-dom` | 19.2.4 | 0 | 1 | 0 | 0 |
| `socket.io` | 4.8.3 | 0 | 0 | 1 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 0 | 0 | 0 |
| `tailwindcss` | 4.2.2 | 0 | 0 | 0 | 0 |
| `vite` | 8.0.1 | 0 | 0 | 0 | 0 |
| **Total** | | **2** | **308** | **25** | **11** |

<details>
<summary>Results by rule (51 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`AXIOS-004`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/axios.js#L28-L44) | 0 | 37 | 0 | 0 |
| [`AXIOS-005`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L187-L194) | 0 | 1 | 0 | 0 |
| [`AXIOS-008`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/Axios.js#L142-L156) | 0 | 1 | 0 | 0 |
| [`AXIOS-011`](https://github.com/axios/axios/blob/c3ce6ee3de8fe82bed2141f14846e2722021865a/lib/core/settle.js#L14-L26) | 0 | 0 | 0 | 1 |
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 1 | 0 | 0 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 5 | 9 | 0 |
| [`EXPRESS-010`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L130-L152) | 0 | 0 | 0 | 1 |
| [`EXPRESS-011`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/utils.js#L162-L184) | 0 | 0 | 0 | 1 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 40 | 2 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 2 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 2 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 1 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 1 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 1 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 1 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 1 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 1 |
| [`MONGOOSE-005`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 3 | 0 | 0 |
| [`MONGOOSE-006`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2135-L2139) | 0 | 11 | 0 | 0 |
| [`MONGOOSE-007`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/model.js#L2326-L2330) | 0 | 52 | 2 | 0 |
| [`MONGOOSE-008`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L4981-L4983) | 0 | 67 | 0 | 0 |
| [`MONGOOSE-009`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L95-L114) | 2 | 0 | 0 | 0 |
| [`MONGOOSE-010`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/docs/migrating_to_9.md#L116-L118) | 0 | 5 | 0 | 0 |
| [`MONGOOSE-011`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/query.js#L3605-L3612) | 0 | 4 | 0 | 0 |
| [`MONGOOSE-012`](https://github.com/Automattic/mongoose/blob/afe43c422f9fd707ebeb02faf25b989c9d7ef02f/lib/mongoose.js#L472-L476) | 0 | 3 | 0 | 0 |
| [`PASSPORT-002`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L180-L183) | 0 | 2 | 0 | 0 |
| [`PASSPORT-003`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/authenticator.js#L57-L66) | 0 | 1 | 0 | 0 |
| [`PASSPORT-004`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/http/request.js#L32-L35) | 0 | 2 | 0 | 0 |
| [`PASSPORT-005`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/authenticate.js#L147-L149) | 0 | 2 | 0 | 0 |
| [`PASSPORT-006`](https://github.com/jaredhanson/passport/blob/33b92f96616642864844753a481df7c5b823e047/lib/middleware/initialize.js#L48-L63) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 22 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 32 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `cookie-parser`, `tailwindcss`, `vite` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@google/generative-ai`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom`, `bcryptjs`, `dotenv`, `eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `framer-motion`, `globals`, `nodemon`, `passport-google-oauth20`, `react-hot-toast`, `react-router-dom`, `socket.io-client`, `twilio`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Ritika2484/serveQ.git
cd serveQ
git checkout 4ac0ce7831944f82c79ce60b09d1916a76dc2354
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[New projects](../new-projects.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
