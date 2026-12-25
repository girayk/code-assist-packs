# simonstaton/AgentManager

The scan reported no problems. 47 of the 1,105 checks stayed open.

| | |
|---|---|
| Project | [simonstaton/AgentManager](https://github.com/simonstaton/AgentManager), "Conduct autonomous agents at scale safely" |
| Commit | [`21b4a08`](https://github.com/simonstaton/AgentManager/tree/21b4a08141742cce784e44c7c09b84fcf74bb335) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 237 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1,105 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 637 | The code follows the rule |
| Open | 47 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 421 | The rule does not concern this place or the installed version |
| **Total** | **1,105** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [simonstaton__AgentManager.csv](simonstaton__AgentManager.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 33 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 13 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A configuration value cannot be read | 1 | For example, a function builds the configuration. |
| **Total** | **47** | |

<details>
<summary>All 47 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `EXPRESS-005` | [server.ts:85](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/server.ts#L85) | Unresolved condition argument of express#default |
| 2 | `EXPRESS-005` | [server.ts:226](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/server.ts#L226) | Unresolved condition argument of express#default |
| 3 | `EXPRESS-005` | [src/routes/hook-config.test.ts:64](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/hook-config.test.ts#L64) | Unresolved condition argument of express#default |
| 4 | `EXPRESS-007` | [src/routes/agents.ts:83](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/agents.ts#L83) | A condition decides whether express#default.Router runs |
| 5 | `EXPRESS-007` | [src/routes/agents.ts:185](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/agents.ts#L185) | Unresolved argument of express#default.Router |
| 6 | `EXPRESS-007` | [src/routes/agents.ts:365](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/agents.ts#L365) | A condition decides whether express#default.Router runs |
| 7 | `EXPRESS-007` | [src/routes/config.ts:306](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/config.ts#L306) | A condition decides whether express#default.Router runs |
| 8 | `EXPRESS-007` | [src/routes/config.ts:401](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/config.ts#L401) | A condition decides whether express#default.Router runs |
| 9 | `EXPRESS-007` | [src/routes/config.ts:444](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/config.ts#L444) | A condition decides whether express#default.Router runs |
| 10 | `EXPRESS-007` | [src/routes/linear-workflows.ts:105](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/linear-workflows.ts#L105) | A condition decides whether express#default.Router runs |
| 11 | `EXPRESS-007` | [src/routes/linear-workflows.ts:177](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/linear-workflows.ts#L177) | A condition decides whether express#default.Router runs |
| 12 | `EXPRESS-007` | [src/routes/linear-workflows.ts:204](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/linear-workflows.ts#L204) | A condition decides whether express#default.Router runs |
| 13 | `EXPRESS-007` | [src/routes/mcp.ts:106](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/mcp.ts#L106) | A condition decides whether express#default.Router runs |
| 14 | `EXPRESS-007` | [src/routes/mcp.ts:112](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/mcp.ts#L112) | A condition decides whether express#default.Router runs |
| 15 | `EXPRESS-007` | [src/routes/mcp.ts:251](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/mcp.ts#L251) | A condition decides whether express#default.Router runs |
| 16 | `EXPRESS-007` | [src/routes/mcp.ts:290](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/mcp.ts#L290) | A condition decides whether express#default.Router runs |
| 17 | `EXPRESS-007` | [src/routes/merge-gate.ts:290](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/merge-gate.ts#L290) | A condition decides whether express#default.Router runs |
| 18 | `EXPRESS-007` | [src/routes/messages.ts:33](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/messages.ts#L33) | A condition decides whether express#default.Router runs |
| 19 | `EXPRESS-007` | [src/routes/messages.ts:46](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/messages.ts#L46) | A condition decides whether express#default.Router runs |
| 20 | `EXPRESS-007` | [src/routes/repositories.ts:207](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/repositories.ts#L207) | A condition decides whether express#default.Router runs |
| 21 | `EXPRESS-007` | [src/routes/scheduler.ts:58](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/scheduler.ts#L58) | A condition decides whether express#default.Router runs |
| 22 | `EXPRESS-007` | [src/routes/scheduler.ts:62](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/scheduler.ts#L62) | A condition decides whether express#default.Router runs |
| 23 | `EXPRESS-007` | [src/routes/tasks.ts:57](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/tasks.ts#L57) | A condition decides whether express#default.Router runs |
| 24 | `EXPRESS-007` | [src/routes/tasks.ts:151](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/tasks.ts#L151) | A condition decides whether express#default.Router runs |
| 25 | `EXPRESS-007` | [src/routes/tasks.ts:174](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/tasks.ts#L174) | A condition decides whether express#default.Router runs |
| 26 | `EXPRESS-007` | [src/routes/tasks.ts:194](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/tasks.ts#L194) | A condition decides whether express#default.Router runs |
| 27 | `EXPRESS-007` | [src/routes/tasks.ts:368](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/tasks.ts#L368) | A condition decides whether express#default.Router runs |
| 28 | `EXPRESS-007` | [src/routes/tasks.ts:438](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/tasks.ts#L438) | A condition decides whether express#default.Router runs |
| 29 | `EXPRESS-007` | [src/routes/tasks.ts:444](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/tasks.ts#L444) | A condition decides whether express#default.Router runs |
| 30 | `EXPRESS-007` | [src/routes/tokens.ts:51](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/tokens.ts#L51) | A condition decides whether express#default.Router runs |
| 31 | `EXPRESS-007` | [src/routes/tokens.ts:105](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/tokens.ts#L105) | A condition decides whether express#default.Router runs |
| 32 | `EXPRESS-007` | [src/routes/workflows-engine.ts:128](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/workflows-engine.ts#L128) | A condition decides whether express#default.Router runs |
| 33 | `EXPRESS-007` | [src/routes/workflows-engine.ts:195](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/workflows-engine.ts#L195) | A condition decides whether express#default.Router runs |
| 34 | `EXPRESS-007` | [src/routes/workflows-engine.ts:258](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/workflows-engine.ts#L258) | A condition decides whether express#default.Router runs |
| 35 | `EXPRESS-007` | [src/routes/workflows.ts:105](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/workflows.ts#L105) | A condition decides whether express#default.Router runs |
| 36 | `EXPRESS-007` | [src/routes/workflows.ts:177](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/workflows.ts#L177) | A condition decides whether express#default.Router runs |
| 37 | `EXPRESS-007` | [src/routes/workflows.ts:204](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/src/routes/workflows.ts#L204) | A condition decides whether express#default.Router runs |
| 38 | `EXPRESS-014` | [server.ts:245](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/server.ts#L245) | Unresolved argument of express#default |
| 39 | `EXPRESS-014` | [server.ts:250](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/server.ts#L250) | Unresolved argument of express#default |
| 40 | `EXPRESS-014` | [server.ts:259](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/server.ts#L259) | Unresolved argument of express#default |
| 41 | `EXPRESS-021` | [server.ts:245](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/server.ts#L245) | Unresolved argument of express#default |
| 42 | `EXPRESS-021` | [server.ts:250](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/server.ts#L250) | Unresolved argument of express#default |
| 43 | `EXPRESS-021` | [server.ts:259](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/server.ts#L259) | Unresolved argument of express#default |
| 44 | `NEXT-LINK-001` | [ui/src/components/SettingsLayout.tsx:32](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/ui/src/components/SettingsLayout.tsx#L32) | Cannot verify next/link#default href, as |
| 45 | `NEXT-LOCALE-001` | [ui/next.config.ts:1](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/ui/next.config.ts#L1) | Unresolved configuration combination |
| 46 | `REACT-DOM-003` | [ui/src/views/TasksView.tsx:40](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/ui/src/views/TasksView.tsx#L40) | Unresolved argument of react-dom#createPortal |
| 47 | `REACT-DOM-003` | [ui/src/views/TasksView.tsx:86](https://github.com/simonstaton/AgentManager/blob/21b4a08141742cce784e44c7c09b84fcf74bb335/ui/src/views/TasksView.tsx#L86) | Unresolved argument of react-dom#createPortal |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 367 | 43 | 7 |
| `next` | 15.5.12 | 0 | 87 | 2 | 286 |
| `react` | 19.2.4 | 0 | 183 | 0 | 0 |
| `vitest` | 4.0.18 | 0 | 0 | 0 | 128 |
| `react-dom` | 19.2.4 | 0 | 0 | 2 | 0 |
| `tailwindcss` | 4.1.18 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **637** | **47** | **421** |

<details>
<summary>Results by rule (40 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 1 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 46 | 3 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 190 | 34 | 0 |
| [`EXPRESS-014`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L382-L388) | 0 | 0 | 3 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 3 | 0 | 6 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 1 |
| [`EXPRESS-021`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L396-L398) | 0 | 0 | 3 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 127 | 0 | 0 |
| [`NEXT-ACTION-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-server.mdx#L48) | 0 | 0 | 0 | 108 |
| [`NEXT-APP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/01-getting-started/15-route-handlers.mdx#L140-L171) | 0 | 15 | 0 | 0 |
| [`NEXT-BUILD-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L125-L140) | 0 | 0 | 0 | 1 |
| [`NEXT-CACHE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/01-directives/use-cache.mdx#L42-L62) | 0 | 0 | 0 | 108 |
| [`NEXT-CLIENT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L110-L120) | 0 | 28 | 0 | 4 |
| [`NEXT-CONFIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L423-L441) | 0 | 0 | 0 | 1 |
| [`NEXT-CONFIG-002`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L406-L419) | 0 | 1 | 0 | 0 |
| [`NEXT-CONFIG-003`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L755-L778) | 0 | 0 | 0 | 1 |
| [`NEXT-EXPORT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 0 | 1 |
| [`NEXT-FETCH-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/fetch.mdx#L70-L79) | 0 | 2 | 0 | 14 |
| [`NEXT-GROUP-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/route-groups.mdx#L31) | 0 | 14 | 0 | 0 |
| [`NEXT-LAYOUT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/layout.mdx#L141-L147) | 0 | 1 | 0 | 0 |
| [`NEXT-LINK-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/link.mdx#L58-L81) | 0 | 7 | 1 | 0 |
| [`NEXT-LOCALE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/static-exports.mdx#L284-L334) | 0 | 0 | 1 | 0 |
| [`NEXT-META-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx#L111) | 0 | 16 | 0 | 0 |
| [`NEXT-MIG-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/02-guides/upgrading/version-16.mdx#L93-L105) | 0 | 0 | 0 | 1 |
| [`NEXT-RENDER-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/04-functions/generate-static-params.mdx#L303-L311) | 0 | 1 | 0 | 0 |
| [`NEXT-RSC-001`](https://github.com/vercel/next.js/blob/v16.5.2/errors/react-client-hook-in-server-component.mdx#L5-L23) | 0 | 2 | 0 | 14 |
| [`NEXT-RUNTIME-002`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/03-file-conventions/02-route-segment-config/runtime.mdx#L6-L25) | 0 | 0 | 0 | 16 |
| [`NEXT-SCRIPT-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/02-components/script.mdx#L72-L83) | 0 | 0 | 0 | 15 |
| [`NEXT-TARGET-001`](https://github.com/vercel/next.js/blob/v16.5.2/packages/next/src/server/config.ts#L2363-L2367) | 0 | 0 | 0 | 1 |
| [`NEXT-WORKSPACE-001`](https://github.com/vercel/next.js/blob/v16.5.2/docs/01-app/03-api-reference/05-config/01-next-config-js/transpilePackages.mdx#L29) | 0 | 0 | 0 | 1 |
| [`REACT-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/ReactMemo.js#L12-L29) | 0 | 1 | 0 | 0 |
| [`REACT-005`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useContext.md#L35-L41) | 0 | 3 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 58 | 0 | 0 |
| [`REACT-017`](https://github.com/reactjs/react.dev/blob/3d9862bce9612a3aefb110d6e1f623e907e8bce2/src/content/reference/react/useMemo.md#L45-L53) | 0 | 7 | 0 | 0 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 114 | 0 | 0 |
| [`REACT-DOM-003`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-dom/src/shared/ReactDOM.js#L57-L69) | 0 | 0 | 2 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 4 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 73 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 47 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.0.18 (rules cover 5.x).
- **No matching code.** The rules for `tailwindcss` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 23 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@google-cloud/storage`, `@tailwindcss/postcss`, `@types/better-sqlite3`, `@types/express`, `@types/node`, `@types/node-cron`, `@types/react`, `@types/react-dom`, `better-sqlite3`, `class-variance-authority`, `clsx`, `concurrently`, `lucide-react`, `node-cron`, `radix-ui`, `react-day-picker`, `react-virtuoso`, `shadcn`, `tailwind-merge`, `tsx`, `tw-animate-css`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/simonstaton/AgentManager.git
cd AgentManager
git checkout 21b4a08141742cce784e44c7c09b84fcf74bb335
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
