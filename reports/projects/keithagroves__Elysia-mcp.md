# keithagroves/Elysia-mcp

The scan reported no problems.

| | |
|---|---|
| Project | [keithagroves/Elysia-mcp](https://github.com/keithagroves/Elysia-mcp), "MCP server implementation" |
| Commit | [`7b1b96b`](https://github.com/keithagroves/Elysia-mcp/tree/7b1b96b51842d7efad86fd071a9d7cc27de5efbc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 6 | The rule does not concern this place or the installed version |
| **Total** | **6** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [keithagroves__Elysia-mcp.csv](keithagroves__Elysia-mcp.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 3.24.2 | 0 | 0 | 0 | 6 |
| **Total** | | **0** | **0** | **0** | **6** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 5 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `zod` 3.24.2 (rules cover 4.x).
- **Version not found.** The lock file does not show a usable version of `elysia`, `hono`, so their rules did not run.
- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysiajs/static`, `@types/bun`, `fastmcp`, `timers`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/keithagroves/Elysia-mcp.git
cd Elysia-mcp
git checkout 7b1b96b51842d7efad86fd071a9d7cc27de5efbc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
