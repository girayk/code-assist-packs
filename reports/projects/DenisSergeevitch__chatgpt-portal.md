# DenisSergeevitch/chatgpt-portal

The scan reported no problems.

| | |
|---|---|
| Project | [DenisSergeevitch/chatgpt-portal](https://github.com/DenisSergeevitch/chatgpt-portal) |
| Commit | [`918bc16`](https://github.com/DenisSergeevitch/chatgpt-portal/tree/918bc1639ec4338e53f344d121557383faf865b1) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 16 JavaScript and TypeScript files, not counting type declarations |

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

Every check is listed in [DenisSergeevitch__chatgpt-portal.csv](DenisSergeevitch__chatgpt-portal.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `playwright` | 1.59.1 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **1** | **0** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PLAYWRIGHT-008`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright-core/types/types.d.ts#L17748-L17748) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 5 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/better-sqlite3`, `@types/node`, `better-sqlite3`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/DenisSergeevitch/chatgpt-portal.git
cd chatgpt-portal
git checkout 918bc1639ec4338e53f344d121557383faf865b1
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
