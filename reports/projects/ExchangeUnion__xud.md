# ExchangeUnion/xud

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [ExchangeUnion/xud](https://github.com/ExchangeUnion/xud), "Exchange Union Daemon" |
| Commit | [`ad66993`](https://github.com/ExchangeUnion/xud/tree/ad6699359ff9f1a8e2fc94f847e0436f403808ee) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 206 JavaScript and TypeScript files, not counting type declarations |

## Not covered

- **Version not found.** The lock file does not show a usable version of `rxjs`, `sequelize`, `supertest`, so their rules did not run.
- **No rule pack.** 70 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@ethersproject/solidity`, `@grpc/grpc-js`, `@types/chai`, `@types/chai-as-promised`, `@types/distributions-poisson-quantile`, `@types/dotenv`, `@types/gulp`, `@types/jest`, `@types/json-stable-stringify`, `@types/mocha`, `@types/node`, `@types/node-forge`, `@types/ramda`, `@types/secp256k1`, `@types/semver`, `@types/sinon`, `@types/supertest`, `@types/swagger-ui-express`, `@types/uuid`, `@types/validator`, `@types/yargs`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `bip39`, `body-parser`, `chai`, `chai-as-promised`, `chalk`, `cli-table3`, `colors`, `concurrently`, `conventional-changelog-cli`, `cross-os`, `distributions-poisson-quantile`, `dotenv`, `eslint`, `eslint-config-airbnb-typescript`, `eslint-config-prettier`, `eslint-plugin-import`, `eslint-plugin-jest`, `ethers`, `fastpriorityqueue`, `google-protobuf`, `grpc-tools`, `grpc_tools_node_protoc_ts`, `gulp`, `jest`, `json-stable-stringify`, `keccak`, `mocha`, `moment`, `node-forge`, `nodemon`, `prettier`, `proto2slate`, `ramda`, `secp256k1`, `semver`, `sinon`, `socks`, `sqlite3`, `swagger-ui-express`, `toml`, `ts-jest`, `ts-node`, `typedoc`, `typescript`, `uuid`, `winston`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ExchangeUnion/xud.git
cd xud
git checkout ad6699359ff9f1a8e2fc94f847e0436f403808ee
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
