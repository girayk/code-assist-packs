# Mortvola/spendcraft

The scan reported no problems. 19 of the 157 checks stayed open.

| | |
|---|---|
| Project | [Mortvola/spendcraft](https://github.com/Mortvola/spendcraft), "The fullstack application boilerplate for Adonisjs" |
| Commit | [`084d3ad`](https://github.com/Mortvola/spendcraft/tree/084d3ad81bb879d68436d23f2520353657014f0f) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 677 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 157 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 137 | The code follows the rule |
| Open | 19 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **157** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Mortvola__spendcraft.csv](Mortvola__spendcraft.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 11 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 8 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **19** | |

<details>
<summary>All 19 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `BULLMQ-002` | [providers/BullMQ.ts:16](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/providers/BullMQ.ts#L16) | Unresolved argument of bullmq#Queue |
| 2 | `BULLMQ-003` | [providers/BullMQ.ts:24](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/providers/BullMQ.ts#L24) | Unresolved argument of bullmq#Worker |
| 3 | `BULLMQ-004` | [providers/BullMQ.ts:28](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/providers/BullMQ.ts#L28) | Unresolved argument of bullmq#QueueEvents |
| 4 | `JOSE-002` | [app/Controllers/Http/WebhookController.ts:313](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Controllers/Http/WebhookController.ts#L313) | Unresolved argument of jose#importJWK |
| 5 | `JOSE-010` | [app/Controllers/Http/WebhookController.ts:313](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Controllers/Http/WebhookController.ts#L313) | Cannot verify jose#importJWK alg |
| 6 | `JWT-002` | [app/Models/User.ts:129](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Models/User.ts#L129) | Unresolved argument of jsonwebtoken#default.sign |
| 7 | `JWT-003` | [app/Controllers/Http/AuthController.ts:36](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Controllers/Http/AuthController.ts#L36) | A condition decides whether jsonwebtoken#default.verify runs |
| 8 | `JWT-004` | [app/Controllers/Http/AuthController.ts:36](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Controllers/Http/AuthController.ts#L36) | A condition decides whether jsonwebtoken#default.verify runs |
| 9 | `JWT-009` | [app/Controllers/Http/AuthController.ts:36](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Controllers/Http/AuthController.ts#L36) | A condition decides whether jsonwebtoken#default.verify runs |
| 10 | `JWT-010` | [app/Controllers/Http/AuthController.ts:36](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Controllers/Http/AuthController.ts#L36) | A condition decides whether jsonwebtoken#default.verify runs |
| 11 | `JWT-013` | [app/Controllers/Http/AuthController.ts:36](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Controllers/Http/AuthController.ts#L36) | A condition decides whether jsonwebtoken#default.verify runs |
| 12 | `JWT-014` | [app/Controllers/Http/AuthController.ts:36](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Controllers/Http/AuthController.ts#L36) | A condition decides whether jsonwebtoken#default.verify runs |
| 13 | `JWT-016` | [app/Controllers/Http/AuthController.ts:36](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Controllers/Http/AuthController.ts#L36) | A condition decides whether jsonwebtoken#default.verify runs |
| 14 | `JWT-017` | [app/Controllers/Http/AuthController.ts:36](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/app/Controllers/Http/AuthController.ts#L36) | A condition decides whether jsonwebtoken#default.verify runs |
| 15 | `REACT-DOM-001` | [client-src/App.tsx:141](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/client-src/App.tsx#L141) | A condition decides whether react-dom/client#createRoot runs |
| 16 | `REACT-DOM-003` | [client-src/App.tsx:122](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/client-src/App.tsx#L122) | Unresolved argument of react-dom#createPortal |
| 17 | `REACT-DOM-003` | [client-src/CategoryInput/CategoryInput.tsx:412](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/client-src/CategoryInput/CategoryInput.tsx#L412) | A condition decides whether react-dom#default.createPortal runs |
| 18 | `REACT-DOM-003` | [client-src/TabView/TabViewMenu.tsx:78](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/client-src/TabView/TabViewMenu.tsx#L78) | A condition decides whether react-dom#createPortal runs |
| 19 | `VITE-007` | [vite.config.ts:8](https://github.com/Mortvola/spendcraft/blob/084d3ad81bb879d68436d23f2520353657014f0f/vite.config.ts#L8) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 111 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 7 | 9 | 0 |
| `jose` | 6.2.19 | 0 | 13 | 2 | 0 |
| `@vitejs/plugin-react` | 6.3.0 | 0 | 5 | 0 | 1 |
| `react-dom` | 19.3.1 | 0 | 0 | 4 | 0 |
| `bullmq` | 6.7.10 | 0 | 0 | 3 | 0 |
| `vite` | 8.4.0 | 0 | 1 | 1 | 0 |
| `pg` | 8.23.1 | 0 | 0 | 0 | 0 |
| `react-router` | 8.5.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **137** | **19** | **1** |

<details>
<summary>Results by rule (41 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`BULLMQ-002`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-003`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`BULLMQ-004`](https://github.com/taskforcesh/bullmq/blob/ee008a781fbed509c7ae3392f196eff5acde1b1a/src/classes/queue-base.ts#L90-L92) | 0 | 0 | 1 | 0 |
| [`JOSE-002`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L309-L311) | 0 | 0 | 1 | 0 |
| [`JOSE-010`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/key/import.ts#L315-L322) | 0 | 0 | 1 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 3 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 7 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 3 | 0 | 0 |
| [`JWT-001`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L140-L141) | 0 | 1 | 0 | 0 |
| [`JWT-002`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L110-L112) | 0 | 0 | 1 | 0 |
| [`JWT-003`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L59-L65) | 0 | 0 | 1 | 0 |
| [`JWT-004`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L106-L114) | 0 | 0 | 1 | 0 |
| [`JWT-006`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-007`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L46-L58) | 0 | 1 | 0 | 0 |
| [`JWT-008`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L14-L17) | 0 | 1 | 0 | 0 |
| [`JWT-009`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L132-L146) | 0 | 0 | 1 | 0 |
| [`JWT-010`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L49-L51) | 0 | 0 | 1 | 0 |
| [`JWT-011`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L29-L29) | 0 | 1 | 0 | 0 |
| [`JWT-012`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L31-L33) | 0 | 1 | 0 | 0 |
| [`JWT-013`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L45-L47) | 0 | 0 | 1 | 0 |
| [`JWT-014`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L53-L55) | 0 | 0 | 1 | 0 |
| [`JWT-015`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/sign.js#L24-L24) | 0 | 1 | 0 | 0 |
| [`JWT-016`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L144-L146) | 0 | 0 | 1 | 0 |
| [`JWT-017`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/verify.js#L176-L189) | 0 | 0 | 1 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 6 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 2 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 13 | 0 | 0 |
| [`REACT-008`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactForwardRef.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 36 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 3 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 49 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 1 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 3 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `pg`, `react-router` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 74 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@adonisjs/assembler`, `@adonisjs/auth`, `@adonisjs/core`, `@adonisjs/cors`, `@adonisjs/drive`, `@adonisjs/env`, `@adonisjs/eslint-config`, `@adonisjs/lucid`, `@adonisjs/mail`, `@adonisjs/prettier-config`, `@adonisjs/redis`, `@adonisjs/session`, `@adonisjs/shield`, `@adonisjs/static`, `@adonisjs/tsconfig`, `@adonisjs/vite`, `@babel/core`, `@babel/plugin-proposal-decorators`, `@eslint/js`, `@japa/api-client`, `@japa/assert`, `@japa/openapi-assertions`, `@japa/plugin-adonisjs`, `@japa/runner`, `@mortvola/forms`, `@mortvola/http`, `@mortvola/usemodal`, `@poppinss/ts-exec`, `@rolldown/plugin-babel`, `@stylistic/eslint-plugin`, `@types/jsonwebtoken`, `@types/luxon`, `@types/proxy-addr`, `@types/react`, `@types/react-dom`, `@types/regenerator-runtime`, `@types/safe-compare`, `@types/web-push`, `@vinejs/vine`, `argon2`, `bcrypt`, `dpdm`, `edge.js`, `eslint`, `fast-xml-parser`, `fetch-h2`, `formik`, `hot-hook`, `js-sha256`, `knip`, `lucide-react`, `luxon`, `mobx`, `mobx-react`, `mobx-react-lite`, `pg-native`, `pino-pretty`, `plaid`, `prettier`, `proxy-addr`, `react-bootstrap`, `react-google-charts`, `react-plaid-link`, `react-responsive`, `react-select`, `reflect-metadata`, `regenerator-runtime`, `safe-compare`, `sass`, `typescript`, `typescript-eslint`, `uuid`, `web-push`, `youch`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Mortvola/spendcraft.git
cd spendcraft
git checkout 084d3ad81bb879d68436d23f2520353657014f0f
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
