# 4onstudios/iris-agent

The scan reported no problems. 23 of the 253 checks stayed open.

| | |
|---|---|
| Project | [4onstudios/iris-agent](https://github.com/4onstudios/iris-agent), "Standalone HTTP coding-agent service and CLI with ACP (Agent Client Protocol) support." |
| Commit | [`fdffaf4`](https://github.com/4onstudios/iris-agent/tree/fdffaf41c500fd37662fefd18627b642f3340c37) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 172 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 253 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 75 | The code follows the rule |
| Open | 23 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 155 | The rule does not concern this place or the installed version |
| **Total** | **253** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [4onstudios__iris-agent.csv](4onstudios__iris-agent.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 9 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **23** | |

<details>
<summary>All 23 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [server.ts:44](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/server.ts#L44) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [tests/agent.chatStreaming.test.ts:134](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/tests/agent.chatStreaming.test.ts#L134) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [tests/agent.desktopAuth.test.ts:72](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/tests/agent.desktopAuth.test.ts#L72) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-005` | [tests/agent.lspRoutes.test.ts:139](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/tests/agent.lspRoutes.test.ts#L139) | Unresolved condition argument of express#default |
| 5 | `EXPRESS-005` | [tests/agent.mcpGating.test.ts:76](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/tests/agent.mcpGating.test.ts#L76) | Unresolved condition argument of express#default |
| 6 | `EXPRESS-005` | [tests/agent.reflectionLoop.test.ts:76](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/tests/agent.reflectionLoop.test.ts#L76) | Unresolved condition argument of express#default |
| 7 | `EXPRESS-005` | [tests/agent.runLifecycle.test.ts:95](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/tests/agent.runLifecycle.test.ts#L95) | Unresolved condition argument of express#default |
| 8 | `EXPRESS-005` | [tests/agent.slashCommand.test.ts:111](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/tests/agent.slashCommand.test.ts#L111) | Unresolved condition argument of express#default |
| 9 | `EXPRESS-005` | [tests/agent.toolStatusPayload.test.ts:67](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/tests/agent.toolStatusPayload.test.ts#L67) | Unresolved condition argument of express#default |
| 10 | `EXPRESS-007` | [api/agent.ts:2242](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L2242) | A condition decides whether express#default.Router runs |
| 11 | `EXPRESS-007` | [api/agent.ts:2498](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L2498) | A condition decides whether express#default.Router runs |
| 12 | `EXPRESS-007` | [api/agent.ts:2552](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L2552) | A condition decides whether express#default.Router runs |
| 13 | `EXPRESS-007` | [api/agent.ts:2572](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L2572) | A condition decides whether express#default.Router runs |
| 14 | `EXPRESS-007` | [api/agent.ts:2598](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L2598) | A condition decides whether express#default.Router runs |
| 15 | `EXPRESS-007` | [api/agent.ts:4328](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L4328) | A condition decides whether express#default.Router runs |
| 16 | `EXPRESS-007` | [api/agent.ts:5302](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L5302) | A condition decides whether express#default.Router runs |
| 17 | `EXPRESS-007` | [api/agent.ts:5856](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L5856) | A condition decides whether express#default.Router runs |
| 18 | `EXPRESS-007` | [api/agent.ts:5873](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L5873) | A condition decides whether express#default.Router runs |
| 19 | `EXPRESS-007` | [api/agent.ts:5900](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L5900) | A condition decides whether express#default.Router runs |
| 20 | `EXPRESS-007` | [api/agent.ts:5963](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L5963) | A condition decides whether express#default.Router runs |
| 21 | `EXPRESS-007` | [api/agent.ts:6037](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L6037) | A condition decides whether express#default.Router runs |
| 22 | `EXPRESS-007` | [api/agent.ts:6043](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/api/agent.ts#L6043) | A condition decides whether express#default.Router runs |
| 23 | `EXPRESS-007` | [server.ts:24](https://github.com/4onstudios/iris-agent/blob/fdffaf41c500fd37662fefd18627b642f3340c37/server.ts#L24) | A condition decides whether express#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.25.76 | 0 | 0 | 0 | 147 |
| `express` | 5.2.1 | 0 | 75 | 23 | 8 |
| **Total** | | **0** | **75** | **23** | **155** |

<details>
<summary>Results by rule (12 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 11 | 9 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 39 | 14 | 0 |
| [`EXPRESS-015`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/request.js#L63-L71) | 0 | 1 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 2 | 0 | 8 |
| [`EXPRESS-018`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/types/urlencoded.js#L71-L73) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 20 | 0 | 0 |
| [`ZOD-001`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1969-L1988) | 0 | 0 | 0 | 6 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 24 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 10 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 2 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 105 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 43 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@agentclientprotocol/sdk`, `@ai-sdk/anthropic`, `@ai-sdk/google`, `@ai-sdk/openai`, `@babel/core`, `@babel/plugin-transform-runtime`, `@babel/preset-env`, `@babel/preset-react`, `@babel/preset-typescript`, `@babel/runtime`, `@mastra/core`, `@mastra/libsql`, `@mastra/memory`, `@modelcontextprotocol/sdk`, `@modelcontextprotocol/sdk-legacy`, `@openrouter/ai-sdk-provider`, `@tanstack/ai`, `@tanstack/ai-compaction`, `@types/express`, `@types/jest`, `@types/json-schema`, `@types/marked-terminal`, `@types/node`, `ajv`, `ajv-formats`, `babel-jest`, `cli-spinners`, `diff`, `dotenv`, `glob`, `isomorphic-git`, `jest`, `json-schema`, `marked`, `marked-terminal`, `pdf-lib`, `pdfjs-dist`, `puppeteer`, `sqlite`, `sqlite3`, `tsx`, `typescript`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/4onstudios/iris-agent.git
cd iris-agent
git checkout fdffaf41c500fd37662fefd18627b642f3340c37
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
