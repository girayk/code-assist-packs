# DontBeAlarmed/startpoint-cn

The scan reported no problems. 24 of the 457 checks stayed open.

| | |
|---|---|
| Project | [DontBeAlarmed/startpoint-cn](https://github.com/DontBeAlarmed/startpoint-cn), "世界弹射物语(World Flipper)CN(雷霆)版本服务端模拟器" |
| Commit | [`ea59b1b`](https://github.com/DontBeAlarmed/startpoint-cn/tree/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,719 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 457 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 365 | The code follows the rule |
| Open | 24 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 68 | The rule does not concern this place or the installed version |
| **Total** | **457** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [DontBeAlarmed__startpoint-cn.csv](DontBeAlarmed__startpoint-cn.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 24 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **24** | |

<details>
<summary>All 24 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `FASTIFY-014` | [src/cn-server.ts:198](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L198) | Cannot verify fastify#default handlerTimeout |
| 2 | `FASTIFY-014` | [src/cn-server.ts:202](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L202) | Cannot verify fastify#default handlerTimeout |
| 3 | `FASTIFY-014` | [src/cn-server.ts:206](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L206) | Cannot verify fastify#default handlerTimeout |
| 4 | `FASTIFY-014` | [src/cn-server.ts:210](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L210) | Cannot verify fastify#default handlerTimeout |
| 5 | `FASTIFY-014` | [src/cn-server.ts:214](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L214) | Cannot verify fastify#default handlerTimeout |
| 6 | `FASTIFY-014` | [src/cn-server.ts:218](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L218) | Cannot verify fastify#default handlerTimeout |
| 7 | `FASTIFY-014` | [src/cn-server.ts:223](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L223) | Cannot verify fastify#default handlerTimeout |
| 8 | `FASTIFY-014` | [src/cn-server.ts:227](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L227) | Cannot verify fastify#default handlerTimeout |
| 9 | `FASTIFY-014` | [src/cn-server.ts:251](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L251) | Cannot verify fastify#default handlerTimeout |
| 10 | `FASTIFY-014` | [src/cn-server.ts:261](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L261) | Cannot verify fastify#default handlerTimeout |
| 11 | `FASTIFY-016` | [src/cn-server.ts:198](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L198) | Cannot verify fastify#default bodyLimit |
| 12 | `FASTIFY-016` | [src/cn-server.ts:202](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L202) | Cannot verify fastify#default bodyLimit |
| 13 | `FASTIFY-016` | [src/cn-server.ts:206](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L206) | Cannot verify fastify#default bodyLimit |
| 14 | `FASTIFY-016` | [src/cn-server.ts:210](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L210) | Cannot verify fastify#default bodyLimit |
| 15 | `FASTIFY-016` | [src/cn-server.ts:214](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L214) | Cannot verify fastify#default bodyLimit |
| 16 | `FASTIFY-016` | [src/cn-server.ts:218](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L218) | Cannot verify fastify#default bodyLimit |
| 17 | `FASTIFY-016` | [src/cn-server.ts:223](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L223) | Cannot verify fastify#default bodyLimit |
| 18 | `FASTIFY-016` | [src/cn-server.ts:227](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L227) | Cannot verify fastify#default bodyLimit |
| 19 | `FASTIFY-016` | [src/cn-server.ts:251](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L251) | Cannot verify fastify#default bodyLimit |
| 20 | `FASTIFY-016` | [src/cn-server.ts:261](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L261) | Cannot verify fastify#default bodyLimit |
| 21 | `FASTIFY-021` | [src/cn-server.ts:227](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/src/cn-server.ts#L227) | Cannot verify fastify#default schema.body |
| 22 | `TQ-QUERY-012` | [admin/src/pages/Mail.tsx:152](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/admin/src/pages/Mail.tsx#L152) | Cannot verify @tanstack/react-query#useQuery enabled |
| 23 | `TQ-QUERY-012` | [admin/src/pages/Mail.tsx:158](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/admin/src/pages/Mail.tsx#L158) | Cannot verify @tanstack/react-query#useQuery enabled |
| 24 | `TQ-QUERY-012` | [admin/src/pages/PlayerDetail.tsx:92](https://github.com/DontBeAlarmed/startpoint-cn/blob/ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac/admin/src/pages/PlayerDetail.tsx#L92) | Cannot verify @tanstack/react-query#useQuery enabled |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@tanstack/react-query` | 5.101.4 | 0 | 344 | 3 | 0 |
| `fastify` | 5.0.0 | 0 | 20 | 21 | 24 |
| `react` | 18.3.1 | 0 | 0 | 0 | 35 |
| `@vitejs/plugin-react` | 4.7.0 | 0 | 0 | 0 | 6 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 2 |
| `pg` | 8.23.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **365** | **24** | **68** |

<details>
<summary>Results by rule (38 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-003`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L817-L822) | 0 | 1 | 0 | 0 |
| [`FASTIFY-005`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/hooks.js#L64-L70) | 0 | 2 | 0 | 0 |
| [`FASTIFY-006`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L619-L621) | 0 | 2 | 0 | 0 |
| [`FASTIFY-008`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L62-L66) | 0 | 4 | 0 | 0 |
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 3 | 0 | 0 |
| [`FASTIFY-013`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 0 | 10 |
| [`FASTIFY-014`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L693-L698) | 0 | 0 | 10 | 0 |
| [`FASTIFY-015`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 0 | 10 |
| [`FASTIFY-016`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L686-L691) | 0 | 0 | 10 | 0 |
| [`FASTIFY-017`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L44-L82) | 0 | 4 | 0 | 0 |
| [`FASTIFY-018`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 0 | 0 | 4 |
| [`FASTIFY-019`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/content-type-parser.js#L54-L56) | 0 | 4 | 0 | 0 |
| [`FASTIFY-021`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/lib/route.js#L680-L684) | 0 | 0 | 1 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 0 | 0 | 1 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 6 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 0 | 0 | 11 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 17 |
| [`REACT-DOM-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/client/ReactDOMRoot.js#L171-L179) | 0 | 0 | 0 | 1 |
| [`TQ-QUERY-001`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/migrating-to-v5.md#L10-L22) | 0 | 76 | 0 | 0 |
| [`TQ-QUERY-002`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/reference/functions/QueryClientProvider.md#L23-L36) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-006`](https://github.com/TanStack/query/blob/96e2e6e9227721f64ec1bfbb234c5cabbf47fe28/docs/framework/react/guides/query-keys.md#L6-L13) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-012`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryObserver.ts#L203-L213) | 0 | 29 | 3 | 0 |
| [`TQ-QUERY-013`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/query-core/src/queryClient.ts#L91-L98) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-014`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-015`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 76 | 0 | 0 |
| [`TQ-QUERY-016`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-017`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 32 | 0 | 0 |
| [`TQ-QUERY-018`](https://github.com/TanStack/query/blob/40991b1632e48d50b43c0016fdf4253bd78bc62e/packages/react-query/src/QueryClientProvider.tsx#L37-L48) | 0 | 1 | 0 | 0 |
| [`TQ-QUERY-019`](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) | 0 | 32 | 0 | 0 |
| [`VITE-004`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L13-L26) | 0 | 0 | 0 | 1 |
| [`VITE-007`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/src/node/env.ts#L29-L60) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-002`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L117-L119) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-003`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L500-L501) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-004`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L233-L234) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-005`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/CHANGELOG.md#L43-L45) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-006`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L353-L361) | 0 | 0 | 0 | 1 |
| [`VITE-REACT-007`](https://github.com/vitejs/vite-plugin-react/blob/03aa88262b1f54e180b08880221e61fd2c8b2a82/packages/plugin-react/src/index.ts#L118-L146) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@vitejs/plugin-react` 4.7.0 (rules cover 6.x), `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `vite` 5.4.21 (rules cover 8.x).
- **No rule pack.** 25 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ant-design/icons`, `@fastify/multipart`, `@fastify/static`, `@types/bcryptjs`, `@types/better-sqlite3`, `@types/cli-progress`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom`, `@types/readline-sync`, `@types/unzipper`, `antd`, `bcryptjs`, `better-sqlite3`, `cli-progress`, `dayjs`, `lucide-react`, `msgpackr`, `react-router-dom`, `readline-sync`, `ts-node`, `ts-node-dev`, `typescript`, `unzipper`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DontBeAlarmed/startpoint-cn.git
cd startpoint-cn
git checkout ea59b1b624b48bfcb8d9b1b9463d8bad356bdcac
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
