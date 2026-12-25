# barockok/slaude

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [barockok/slaude](https://github.com/barockok/slaude), "Slack-native Claude Code runtime. Onboard AI agent as team member." |
| Commit | [`03b3182`](https://github.com/barockok/slaude/tree/03b31820b844b764e49b6a9d5a7b21686dfb9956) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 1,816 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `@anthropic-ai/sdk`, `@vitejs/plugin-react`, `bullmq`, `ioredis`, `react`, `react-dom`, `vite`, `zod`, so their rules did not run.
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@anthropic-ai/claude-agent-sdk`, `@copilotkit/aimock`, `@electric-sql/pglite`, `@opentui/core`, `@opentui/react`, `@playwright/test`, `@slack/bolt`, `@types/bun`, `@types/react`, `@types/react-dom`, `@types/ssh2`, `ajv`, `gbrain`, `marked`, `re2js`, `ssh2`, `typescript`, `yaml`, `zod-to-json-schema`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/barockok/slaude.git
cd slaude
git checkout 03b31820b844b764e49b6a9d5a7b21686dfb9956
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
