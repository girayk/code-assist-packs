# lfpoulain/Cornelius

The scan reported no problems. 22 of the 610 checks stayed open.

| | |
|---|---|
| Project | [lfpoulain/Cornelius](https://github.com/lfpoulain/Cornelius) |
| Commit | [`5e0d4c3`](https://github.com/lfpoulain/Cornelius/tree/5e0d4c309b16b004e0a282d8c79a254427290dea) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 403 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 610 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 461 | The code follows the rule |
| Open | 22 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 127 | The rule does not concern this place or the installed version |
| **Total** | **610** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lfpoulain__Cornelius.csv](lfpoulain__Cornelius.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 21 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **22** | |

<details>
<summary>All 22 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [server/app.ts:1019](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1019) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [server/app.ts:1282](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1282) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [server/app.ts:1283](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1283) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [server/app.ts:1539](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1539) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [server/app.ts:1545](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1545) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [server/app.ts:2245](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L2245) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [server/app.ts:2247](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L2247) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-016` | [server/app.ts:1019](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1019) | Cannot verify fastify#default bodyLimit |
| 9 | `FASTIFY-016` | [server/app.ts:1282](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1282) | Cannot verify fastify#default bodyLimit |
| 10 | `FASTIFY-016` | [server/app.ts:1283](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1283) | Cannot verify fastify#default bodyLimit |
| 11 | `FASTIFY-016` | [server/app.ts:1539](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1539) | Cannot verify fastify#default bodyLimit |
| 12 | `FASTIFY-016` | [server/app.ts:1545](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1545) | Cannot verify fastify#default bodyLimit |
| 13 | `FASTIFY-016` | [server/app.ts:2245](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L2245) | Cannot verify fastify#default bodyLimit |
| 14 | `FASTIFY-016` | [server/app.ts:2247](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L2247) | Cannot verify fastify#default bodyLimit |
| 15 | `FASTIFY-021` | [server/app.ts:1019](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1019) | Cannot verify fastify#default schema.body |
| 16 | `FASTIFY-021` | [server/app.ts:1282](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1282) | Cannot verify fastify#default schema.body |
| 17 | `FASTIFY-021` | [server/app.ts:1283](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1283) | Cannot verify fastify#default schema.body |
| 18 | `FASTIFY-021` | [server/app.ts:1545](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L1545) | Cannot verify fastify#default schema.body |
| 19 | `FASTIFY-021` | [server/app.ts:2245](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L2245) | Cannot verify fastify#default schema.body |
| 20 | `FASTIFY-021` | [server/app.ts:2247](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/server/app.ts#L2247) | Cannot verify fastify#default schema.body |
| 21 | `REACT-002` | [web/components/admin/shared.tsx:302](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/web/components/admin/shared.tsx#L302) | A condition decides whether react#cloneElement runs |
| 22 | `VITE-007` | [vite.config.ts:8](https://github.com/lfpoulain/Cornelius/blob/5e0d4c309b16b004e0a282d8c79a254427290dea/vite.config.ts#L8) | Unresolved argument of vite#loadEnv |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.0 | 0 | 294 | 1 | 0 |
| `fastify` | 5.12.5 | 0 | 138 | 20 | 124 |
| `openai` | 7.15.0 | 0 | 21 | 0 | 1 |
| `@vitejs/plugin-react` | 6.1.1 | 0 | 5 | 0 | 2 |
| `vite` | 8.3.0 | 0 | 2 | 1 | 0 |
| `react-dom` | 19.3.0 | 0 | 1 | 0 | 0 |
| `tailwindcss` | 4.3.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **461** | **22** | **127** |

<details>
<summary>Results by rule (34 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 4 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 4 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 7 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 62 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 55 | 7 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 62 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 55 | 7 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 12 | 6 | 0 |
| [`OPENAI-001`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/package.json#L19-L21) | 0 | 1 | 0 | 0 |
| [`OPENAI-002`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L637-L638) | 0 | 8 | 0 | 0 |
| [`OPENAI-003`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/MIGRATION.md#L247-L279) | 0 | 8 | 0 | 0 |
| [`OPENAI-006`](https://github.com/openai/openai-node/blob/a4bb9e2f1ce4f078cd607d6eacd3f525520b7a61/src/client.ts#L2487-L2489) | 0 | 4 | 0 | 1 |
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 10 | 0 | 0 |
| [`REACT-002`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L769-L775) | 0 | 0 | 1 | 0 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 2 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 1 | 0 | 0 |
| [`REACT-007`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/lazy.md#L33-L39) | 0 | 2 | 0 | 0 |
| [`REACT-013`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-014`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useSyncExternalStore.md#L35-L48) | 0 | 4 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 118 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 146 | 0 | 0 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 1 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 1 | 0 | 0 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 1 | 0 | 0 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 1 | 0 |
| [`VITE-REACT-001`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/package.json#L77-L79) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 1 | 0 | 0 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cookie`, `@fastify/rate-limit`, `@fastify/static`, `@fastify/websocket`, `@livekit/rtc-node`, `@mistralai/mistralai`, `@playwright/test`, `@tailwindcss/vite`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `@types/ws`, `ajv`, `ajv-formats`, `bonjour-service`, `class-variance-authority`, `clsx`, `hls.js`, `lucide-react`, `prettier`, `qrcode-generator`, `radix-ui`, `selfsigned`, `tailwind-merge`, `three`, `tsx`, `typescript`, `ws`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lfpoulain/Cornelius.git
cd Cornelius
git checkout 5e0d4c309b16b004e0a282d8c79a254427290dea
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
