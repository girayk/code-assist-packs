# bubu629/Universal-License-Infrastructure

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [bubu629/Universal-License-Infrastructure](https://github.com/bubu629/Universal-License-Infrastructure) |
| Commit | [`26668db`](https://github.com/bubu629/Universal-License-Infrastructure/tree/26668db346acb964a75eedb3ad7ad0ba724369fb) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 29 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `hono` | 5.0.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `hono` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 3 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cloudflare/workers-types`, `typescript`, `wrangler`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bubu629/Universal-License-Infrastructure.git
cd Universal-License-Infrastructure
git checkout 26668db346acb964a75eedb3ad7ad0ba724369fb
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
