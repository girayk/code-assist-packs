# Kak0ytachel/BattleshipBackend

The scan reported no problems.

| | |
|---|---|
| Project | [Kak0ytachel/BattleshipBackend](https://github.com/Kak0ytachel/BattleshipBackend) |
| Commit | [`e0bf098`](https://github.com/Kak0ytachel/BattleshipBackend/tree/e0bf0989d77da07b8af9d3d5c73fef7208aa9e55) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 4 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **1** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Kak0ytachel__BattleshipBackend.csv](Kak0ytachel__BattleshipBackend.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `fastify` | 5.8.5 | 0 | 1 | 0 | 0 |
| `pg` | 8.20.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **0** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`FASTIFY-011`](https://github.com/fastify/fastify/blob/b6effe0d948fc048c6e24fb98e9c3be5655e73e8/fastify.js#L909-L913) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `pg` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 12 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fastify/cors`, `@fastify/jwt`, `@fastify/postgres`, `@fastify/websocket`, `@types/node`, `@types/pg`, `@types/ws`, `dotenv`, `fastify-plugin`, `node-pg-migrate`, `pino-pretty`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Kak0ytachel/BattleshipBackend.git
cd BattleshipBackend
git checkout e0bf0989d77da07b8af9d3d5c73fef7208aa9e55
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
