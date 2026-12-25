# Zaid-maker/npc-adventure-bot

The scan reported no problems.

| | |
|---|---|
| Project | [Zaid-maker/npc-adventure-bot](https://github.com/Zaid-maker/npc-adventure-bot) |
| Commit | [`ac4031d`](https://github.com/Zaid-maker/npc-adventure-bot/tree/ac4031d1bc31f76dbd388cd2695d9a3f62c85e0b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 53 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 6 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **6** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Zaid-maker__npc-adventure-bot.csv](Zaid-maker__npc-adventure-bot.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `sequelize` | 6.37.7 | 0 | 6 | 0 | 0 |
| **Total** | | **0** | **6** | **0** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`SEQUELIZE-005`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L371-L376) | 0 | 2 | 0 | 0 |
| [`SEQUELIZE-009`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L339-L366) | 0 | 2 | 0 | 0 |
| [`SEQUELIZE-010`](https://github.com/sequelize/sequelize/blob/cb7f99ad05de56137672ab95586359ff6ceba004/src/sequelize.js#L307-L309) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `chalk`, `discord-api-types`, `discord.js`, `dotenv`, `prettier`, `sequelize-typescript`, `sqlite3`, `typescript`, `umzug`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Zaid-maker/npc-adventure-bot.git
cd npc-adventure-bot
git checkout ac4031d1bc31f76dbd388cd2695d9a3f62c85e0b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
