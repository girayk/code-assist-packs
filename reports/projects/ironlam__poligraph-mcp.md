# ironlam/poligraph-mcp

The scan reported no problems.

| | |
|---|---|
| Project | [ironlam/poligraph-mcp](https://github.com/ironlam/poligraph-mcp), "Serveur MCP pour accéder aux données de Poligraph — observatoire citoyen de la vie politique" |
| Commit | [`2d4f2bc`](https://github.com/ironlam/poligraph-mcp/tree/2d4f2bcc7b92bafda8bf1907a263d0cab5f226a8) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 27 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 65 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 65 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **65** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ironlam__poligraph-mcp.csv](ironlam__poligraph-mcp.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `zod` | 4.6.7 | 0 | 63 | 0 | 0 |
| `express` | 5.2.1 | 0 | 2 | 0 | 0 |
| `cors` | 2.8.6 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **65** | **0** | **0** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 1 | 0 | 0 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 1 | 0 | 0 |
| [`ZOD-029`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/core/util.ts#L276-L280) | 0 | 7 | 0 | 0 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 56 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `cors` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 6 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@modelcontextprotocol/sdk`, `@types/cors`, `@types/express`, `@types/node`, `@vercel/node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ironlam/poligraph-mcp.git
cd poligraph-mcp
git checkout 2d4f2bcc7b92bafda8bf1907a263d0cab5f226a8
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
