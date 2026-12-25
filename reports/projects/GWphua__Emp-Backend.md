# GWphua/Emp-Backend

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [GWphua/Emp-Backend](https://github.com/GWphua/Emp-Backend) |
| Commit | [`2f4efd9`](https://github.com/GWphua/Emp-Backend/tree/2f4efd9832b1ce00a193a10959a177317b6f2846) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 31 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `cors`, `express`, `jsonwebtoken`, `pg`, `sequelize`, so their rules did not run.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcryptjs`, `@types/cors`, `@types/express`, `@types/express-session`, `@types/jsonwebtoken`, `@types/node`, `bcryptjs`, `body-parser`, `connect-session-sequelize`, `dotenv`, `express-session`, `joi`, `nodemon`, `pg-hstore`, `sequelize-cli`, `tsc-watch`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GWphua/Emp-Backend.git
cd Emp-Backend
git checkout 2f4efd9832b1ce00a193a10959a177317b6f2846
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
