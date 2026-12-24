# GWphua/Emp-Backend

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [GWphua/Emp-Backend](https://github.com/GWphua/Emp-Backend) |
| Commit | [`2f4efd9`](https://github.com/GWphua/Emp-Backend/tree/2f4efd9832b1ce00a193a10959a177317b6f2846) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 31 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `cors`, `express`, `jsonwebtoken`, `pg`, `sequelize`, so their rules did not run.
- **No rule pack.** 17 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/bcryptjs`, `@types/cors`, `@types/express`, `@types/express-session`, `@types/jsonwebtoken`, `@types/node`, `bcryptjs`, `body-parser`, `connect-session-sequelize`, `dotenv`, `express-session`, `joi`, `nodemon`, `pg-hstore`, `sequelize-cli`, `tsc-watch`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/GWphua/Emp-Backend.git
cd Emp-Backend
git checkout 2f4efd9832b1ce00a193a10959a177317b6f2846
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
