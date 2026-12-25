# XeroAPI/xero-node-sso-app

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [XeroAPI/xero-node-sso-app](https://github.com/XeroAPI/xero-node-sso-app), "a starter project using node, express, typescript, xero-node, and oauth 2.0" |
| Commit | [`0d7a03c`](https://github.com/XeroAPI/xero-node-sso-app/tree/0d7a03c1695ab5779cd9103edaa915ae4b324040) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 3 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `cookie-parser`, `cors`, `express`, `pg`, `sequelize`, so their rules did not run.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/express`, `@types/express-session`, `@types/node`, `dotenv`, `ejs`, `express-session`, `jwt-decode`, `nodemon`, `openid-client`, `sequelize-cli`, `ts-lint`, `ts-node-dev`, `typescript`, `xero-node`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/XeroAPI/xero-node-sso-app.git
cd xero-node-sso-app
git checkout 0d7a03c1695ab5779cd9103edaa915ae4b324040
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
