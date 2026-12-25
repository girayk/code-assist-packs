# TurkishMagikarp/AgentDeck-Public

The scan reported no problems. 1 of the 23 checks stayed open.

| | |
|---|---|
| Project | [TurkishMagikarp/AgentDeck-Public](https://github.com/TurkishMagikarp/AgentDeck-Public) |
| Commit | [`47411a8`](https://github.com/TurkishMagikarp/AgentDeck-Public/tree/47411a8a0fdd00d3011460eef23a5d5a05bcf8b5) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 197 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 23 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 19 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 3 | The rule does not concern this place or the installed version |
| **Total** | **23** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [TurkishMagikarp__AgentDeck-Public.csv](TurkishMagikarp__AgentDeck-Public.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `ANTHROPIC-008` | [server/managedAgent.ts:164](https://github.com/TurkishMagikarp/AgentDeck-Public/blob/47411a8a0fdd00d3011460eef23a5d5a05bcf8b5/server/managedAgent.ts#L164) | Cannot verify @anthropic-ai/sdk/tools/agent-toolset/node#betaAgentToolset20260401 unrestrictedPaths |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 15 | 0 | 0 |
| `@anthropic-ai/sdk` | 1.12.0 | 0 | 4 | 1 | 0 |
| `hono` | 4.13.19 | 0 | 0 | 0 | 2 |
| `vite` | 6.4.6 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **19** | **1** | **3** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ANTHROPIC-001`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1106-L1112) | 0 | 2 | 0 | 0 |
| [`ANTHROPIC-002`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/client.ts#L1167-L1167) | 0 | 2 | 0 | 0 |
| [`ANTHROPIC-008`](https://github.com/anthropics/anthropic-sdk-typescript/blob/bd0947d98665dabee7932e46e961d84e5fd3ece0/src/tools/agent-toolset/node.ts#L124-L132) | 0 | 0 | 1 | 0 |
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`HONO-016`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/src/utils/cookie.ts#L261-L267) | 0 | 0 | 0 | 1 |
| [`VITE-005`](https://github.com/vitejs/vite/blob/e6dcf986d63006cf31fdaa3dc31fdfa4237f11b6/packages/vite/package.json#L194-L196) | 0 | 0 | 0 | 1 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 3 | 0 | 0 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 2 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 10 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.19 (rules cover 5.x), `vite` 6.4.6 (rules cover 8.x).
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fontsource-variable/ibm-plex-sans`, `@fontsource-variable/jetbrains-mono`, `@hono/node-server`, `@modelcontextprotocol/sdk`, `@types/node`, `@types/web-push`, `solid-js`, `typescript`, `vite-plugin-solid`, `web-push`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/TurkishMagikarp/AgentDeck-Public.git
cd AgentDeck-Public
git checkout 47411a8a0fdd00d3011460eef23a5d5a05bcf8b5
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
