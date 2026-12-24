# XeroAPI/xero-node-sso-app

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [XeroAPI/xero-node-sso-app](https://github.com/XeroAPI/xero-node-sso-app), "a starter project using node, express, typescript, xero-node, and oauth 2.0" |
| Commit | [`0d7a03c`](https://github.com/XeroAPI/xero-node-sso-app/tree/0d7a03c1695ab5779cd9103edaa915ae4b324040) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 3 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `cookie-parser`, `cors`, `express`, `pg`, `sequelize`, so their rules did not run.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/express`, `@types/express-session`, `@types/node`, `dotenv`, `ejs`, `express-session`, `jwt-decode`, `nodemon`, `openid-client`, `sequelize-cli`, `ts-lint`, `ts-node-dev`, `typescript`, `xero-node`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/XeroAPI/xero-node-sso-app.git
cd xero-node-sso-app
git checkout 0d7a03c1695ab5779cd9103edaa915ae4b324040
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
