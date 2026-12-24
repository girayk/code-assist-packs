# ether/etherpad

The scan reported 3 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [ether/etherpad](https://github.com/ether/etherpad), "A free and open source realtime collaborative editor" |
| Commit | [`2a1f2d5`](https://github.com/ether/etherpad/tree/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 676 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 489 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 3 | Code Assist found that the code breaks the rule |
| Passed | 463 | The code follows the rule |
| Open | 12 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **489** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ether__etherpad.csv](ether__etherpad.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Findings

### 1. Warning: `I18NEXT-007`, 2 places

| | |
|---|---|
| Rule | `I18NEXT-007` ([source](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304)) |
| Severity | Warning |
| Library | `i18next` 27.2.16 |
| Review | Not reviewed |

**Problem.** i18next.init() returns a promise that settles once the resources are loaded; a bare call discards it.

**Fix.** Await the init() promise (or pass its finished callback) before the first t() call.

<details>
<summary>All 2 places</summary>

- [admin/src/components/settings/\_\_tests\_\_/fillableSettings.test.tsx:12](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/admin/src/components/settings/__tests__/fillableSettings.test.tsx#L12)
- [admin/src/components/settings/widgets/\_\_tests\_\_/EnvPill.test.tsx:10](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/admin/src/components/settings/widgets/__tests__/EnvPill.test.tsx#L10)

</details>

### 2. Warning: `VITE-REACT-002`, 1 place

| | |
|---|---|
| Rule | `VITE-REACT-002` ([source](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119)) |
| Severity | Warning |
| Library | `@vitejs/plugin-react` 6.3.1 |
| Review | Not reviewed |

**Problem.** `babel` was removed from the react() options in @vitejs/plugin-react 6.0.0: babel is no longer a dependency and every transform now runs through Oxc, so the key is never read.

**Fix.** Delete the `babel` key and pass Babel as a separate `@rolldown/plugin-babel` plugin: `plugins: [react(), babel({ plugins: [...] })]`; for React Compiler use `babel({ presets: [reactCompilerPreset()] })` imported from '@vitejs/plugin-react'.

<details>
<summary>The place</summary>

- [admin/vite.config.ts:19](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/admin/vite.config.ts#L19)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 12 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **12** | |

<details>
<summary>All 12 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [src/node/hooks/express.ts:189](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/src/node/hooks/express.ts#L189) | Unresolved argument of express#default |
| 2 | `EXPRESS-013` | [src/node/hooks/express.ts:137](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/src/node/hooks/express.ts#L137) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-013` | [src/node/hooks/express.ts:142](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/src/node/hooks/express.ts#L142) | Unresolved argument of express#default |
| 4 | `EXPRESS-013` | [src/node/hooks/express.ts:160](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/src/node/hooks/express.ts#L160) | Unresolved argument of express#default |
| 5 | `REACT-007` | [admin/src/api/QueryProvider.tsx:10](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/admin/src/api/QueryProvider.tsx#L10) | Unresolved argument of react#lazy |
| 6 | `REACT-018` | [admin/src/utils/useDebounce.ts:14](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/admin/src/utils/useDebounce.ts#L14) | Unresolved argument of react#useMemo |
| 7 | `REACT-I18NEXT-001` | [admin/src/main.tsx:41](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/admin/src/main.tsx#L41) | Cannot verify react-i18next#I18nextProvider i18n |
| 8 | `SOCKETIO-004` | [src/node/hooks/express/socketio.ts:218](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/src/node/hooks/express/socketio.ts#L218) | Unresolved argument of socket.io#Server |
| 9 | `SUPERTEST-004` | [src/tests/container/specs/api/pad.js:16](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/src/tests/container/specs/api/pad.js#L16) | Unresolved callback argument of supertest#default.expect |
| 10 | `SUPERTEST-004` | [src/tests/container/specs/api/pad.js:24](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/src/tests/container/specs/api/pad.js#L24) | Unresolved callback argument of supertest#default.expect |
| 11 | `SUPERTEST-004` | [src/tests/container/specs/api/pad.js:35](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/src/tests/container/specs/api/pad.js#L35) | Unresolved callback argument of supertest#default.expect |
| 12 | `TQ-QUERY-002` | [admin/src/api/QueryProvider.tsx:31](https://github.com/ether/etherpad/blob/2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64/admin/src/api/QueryProvider.tsx#L31) | Cannot verify @tanstack/react-query#QueryClientProvider client |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react-i18next` | 18.0.4 | 0 | 161 | 1 | 0 |
| `supertest` | 7.3.2 | 0 | 111 | 3 | 0 |
| `react` | 19.3.1 | 0 | 94 | 2 | 0 |
| `vitest` | 5.1.2 | 0 | 41 | 0 | 0 |
| `express` | 5.3.0 | 0 | 8 | 4 | 4 |
| `jose` | 6.3.1 | 0 | 11 | 0 | 0 |
| `react-hook-form` | 7.94.0 | 0 | 10 | 0 | 0 |
| `i18next` | 27.2.16 | 2 | 7 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 2 | 0 | 6 |
| `@vitejs/plugin-react` | 6.3.1 | 1 | 4 | 0 | 1 |
| `@tanstack/react-query` | 5.108.9 | 0 | 2 | 1 | 0 |
| `openapi-react-query` | 0.5.4 | 0 | 2 | 0 | 0 |
| `socket.io` | 4.8.4 | 0 | 1 | 1 | 0 |
| `zustand` | 5.1.0 | 0 | 2 | 0 | 0 |
| `cookie-parser` | 1.4.7 | 0 | 1 | 0 | 0 |
| `jsonwebtoken` | 9.0.3 | 0 | 1 | 0 | 0 |
| `mysql2` | 3.27.0 | 0 | 1 | 0 | 0 |
| `nodemailer` | 10.6.10 | 0 | 1 | 0 | 0 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 19.3.1 | 0 | 1 | 0 | 0 |
| `redis` | 6.4.0 | 0 | 1 | 0 | 0 |
| `vite` | 8.4.5 | 0 | 0 | 0 | 0 |
| **Total** | | **3** | **463** | **12** | **11** |

<details>
<summary>Results by rule (63 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`COOKIE-PARSER-003`](https://github.com/expressjs/cookie-parser/blob/5d61e1e2f3f18efe8f94e5fad2886b48864d6c78/package.json#L36-L38) | 0 | 1 | 0 | 0 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 5 | 1 | 0 |
| [`EXPRESS-013`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L678-L681) | 0 | 0 | 3 | 2 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 2 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 1 | 0 | 0 |
| [`I18NEXT-001`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L369-L371) | 0 | 1 | 0 | 0 |
| [`I18NEXT-007`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L297-L304) | 2 | 0 | 0 | 0 |
| [`I18NEXT-012`](https://www.i18next.com/misc/migration-guide.md) | 0 | 2 | 0 | 0 |
| [`I18NEXT-013`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/CHANGELOG.md#L140-L142) | 0 | 2 | 0 | 0 |
| [`I18NEXT-014`](https://github.com/i18next/i18next/blob/96e7ba53cee455b3a0f77ba6bdbaf34b7fe9a0c8/src/i18next.js#L194-L200) | 0 | 2 | 0 | 0 |
| [`JOSE-011`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/lib/jwt_claims_set.ts#L301-L307) | 0 | 4 | 0 | 0 |
| [`JOSE-012`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/verify.ts#L36-L40) | 0 | 3 | 0 | 0 |
| [`JOSE-013`](https://github.com/panva/jose/blob/c7c6a996b2eb16f4c9a0ee51ebc50509a25f00eb/src/jwt/sign.ts#L106-L117) | 0 | 4 | 0 | 0 |
| [`JWT-005`](https://github.com/auth0/node-jsonwebtoken/blob/ed59e76ea37a80f54b833668c02a5271984dcba3/package.json#L60-L63) | 0 | 1 | 0 | 0 |
| [`MYSQL2-001`](https://github.com/sidorares/node-mysql2/blob/be78792dd66536256d6eaf40c95cea1a6845d4ff/package.json#L56-L58) | 0 | 1 | 0 | 0 |
| [`NODEMAILER-001`](https://github.com/nodemailer/nodemailer/blob/3b58ca545ef6fbeb01d049aaa6f6ccac52c56179/package.json#L176-L178) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 2 | 0 | 0 |
| [`OPENAPI-RQ-001`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-react-query/src/index.ts#L191-L195) | 0 | 2 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 10 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 0 | 1 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 25 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 17 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 42 | 1 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`REACT-I18NEXT-001`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/I18nextProvider.js#L4-L6) | 0 | 0 | 1 | 0 |
| [`REACT-I18NEXT-004`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 142 | 0 | 0 |
| [`REACT-I18NEXT-005`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/TransWithoutContext.js#L524-L534) | 0 | 2 | 0 | 0 |
| [`REACT-I18NEXT-007`](https://github.com/i18next/react-i18next/blob/def28df2de356b218131e7618d7b30b0fbae389f/src/useTranslation.js#L180-L185) | 0 | 17 | 0 | 0 |
| [`REDIS-001`](https://github.com/redis/node-redis/blob/7b8245cd972926b1fb589ec4da2724a0185a00ff/packages/redis/package.json#L22-L24) | 0 | 1 | 0 | 0 |
| [`RHF-005`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L51-L53) | 0 | 2 | 0 | 0 |
| [`RHF-006`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L123-L123) | 0 | 2 | 0 | 0 |
| [`RHF-007`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L63-L63) | 0 | 2 | 0 | 0 |
| [`RHF-008`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L116-L141) | 0 | 2 | 0 | 0 |
| [`RHF-009`](https://github.com/react-hook-form/react-hook-form/blob/8caeef907b70da5d7ab3444c77db41b3be2f9454/src/types/form.ts#L122-L133) | 0 | 2 | 0 | 0 |
| [`SOCKETIO-004`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/lib/index.ts#L485-L495) | 0 | 0 | 1 | 0 |
| [`SOCKETIO-010`](https://github.com/socketio/socket.io/blob/c239eb5d8945cee40a696a26e4aca00016f9565f/packages/socket.io/package.json#L81-L83) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-001`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L26-L31) | 0 | 13 | 0 | 0 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |
| [`SUPERTEST-004`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L372-L397) | 0 | 50 | 3 | 0 |
| [`SUPERTEST-007`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/index.js#L44-L49) | 0 | 17 | 0 | 0 |
| [`SUPERTEST-009`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/lib/test.js#L359-L362) | 0 | 30 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 0 | 1 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 1 | 0 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 2 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 31 | 0 | 0 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 5 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 1 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 2 | 0 | 0 |
| [`ZUSTAND-003`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/react.ts#L44-L64) | 0 | 1 | 0 | 0 |
| [`ZUSTAND-004`](https://github.com/pmndrs/zustand/blob/9fed2eb2f3af672da9f7bf694b996df3831fc207/src/vanilla.ts#L94-L100) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `vite` found no place to check. This does not mean that their use is correct.
- **Compiled files.** 1 bundled or binary files were left out.
- **No rule pack.** 106 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elastic/elasticsearch`, `@playwright/test`, `@radix-ui/react-dialog`, `@radix-ui/react-switch`, `@radix-ui/react-toast`, `@radix-ui/react-visually-hidden`, `@tanstack/react-query-devtools`, `@types/async`, `@types/cookie-parser`, `@types/cross-spawn`, `@types/ejs`, `@types/express`, `@types/express-session`, `@types/formidable`, `@types/http-errors`, `@types/jquery`, `@types/js-cookie`, `@types/jsdom`, `@types/jsonwebtoken`, `@types/mime-types`, `@types/mocha`, `@types/node`, `@types/nodemailer`, `@types/oidc-provider`, `@types/pdfkit`, `@types/react`, `@types/react-dom`, `@types/semver`, `@types/sinon`, `@types/supertest`, `@types/underscore`, `@types/whatwg-mimetype`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `async`, `babel-plugin-react-compiler`, `cassandra-driver`, `chokidar`, `cross-env`, `cross-spawn`, `dirty-ts`, `ejs`, `entities`, `esbuild`, `eslint`, `eslint-config-etherpad`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `etherpad-cli-client`, `express-rate-limit`, `express-session`, `formidable`, `html-to-docx`, `htmlparser2`, `http-errors`, `i18next-browser-languagedetector`, `js-cookie`, `jsdom`, `jsonc-parser`, `jwt-decode`, `languages4translatewiki`, `live-plugin-manager`, `lodash.clonedeep`, `log4js`, `lru-cache`, `lucide-react`, `mammoth`, `measured-core`, `mime-types`, `mocha`, `mocha-froth`, `mongodb`, `mssql`, `nano`, `nodeify`, `oidc-provider`, `openapi-backend`, `openapi-schema-validation`, `openapi-typescript`, `oxc-minify`, `pdfkit`, `prom-client`, `proxy-addr`, `rate-limiter-flexible`, `react-router-dom`, `rehype`, `rehype-minify-whitespace`, `resolve`, `rethinkdb`, `rusty-store-kv`, `semver`, `set-cookie-parser`, `sinon`, `socket.io-client`, `split-grid`, `superagent`, `surrealdb`, `tinycon`, `tsx`, `typescript`, `ueberdb2`, `underscore`, `undici`, `vite-plugin-babel`, `vitepress`, `wtfnode`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ether/etherpad.git
cd etherpad
git checkout 2a1f2d524ea3aa8511a61aa8e9cf7188f541ba64
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
