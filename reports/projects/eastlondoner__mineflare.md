# eastlondoner/mineflare

The scan reported no problems.

| | |
|---|---|
| Project | [eastlondoner/mineflare](https://github.com/eastlondoner/mineflare), "Alchemy Typescript Project" |
| Commit | [`a938830`](https://github.com/eastlondoner/mineflare/tree/a938830604fb74774d73662022d9b47a0305f465) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 39 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 11 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 11 | The rule does not concern this place or the installed version |
| **Total** | **11** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [eastlondoner__mineflare.csv](eastlondoner__mineflare.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `elysia` | 1.4.9 | 0 | 0 | 0 | 6 |
| `zod` | 3.25.76 | 0 | 0 | 0 | 5 |
| `drizzle-orm` | 0.44.5 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.20 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **11** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 6 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 0 | 1 |
| [`ZOD-031`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1556-L1561) | 0 | 0 | 0 | 1 |
| [`ZOD-056`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/docs/content/v4/changelog.mdx#L54-L92) | 0 | 0 | 0 | 3 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `drizzle-orm` 0.44.5 (rules cover 0.x), `vite` 5.4.20 (rules cover 8.x), `zod` 3.25.76 (rules cover 4.x).
- **No rule pack.** 16 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/containers`, `@cloudflare/workers-types`, `@elysiajs/cors`, `@elysiajs/eden`, `@libsql/client`, `@modelcontextprotocol/sdk`, `@preact/signals`, `@types/bun`, `@types/node`, `@xterm/addon-fit`, `@xterm/addon-web-links`, `@xterm/xterm`, `agents`, `alchemy`, `preact`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/eastlondoner/mineflare.git
cd mineflare
git checkout a938830604fb74774d73662022d9b47a0305f465
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
