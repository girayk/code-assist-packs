# ArkEcosystem/mainsail

The scan reported no problems. 6 of the 38 checks stayed open.

| | |
|---|---|
| Project | [ArkEcosystem/mainsail](https://github.com/ArkEcosystem/mainsail), "The packages that make up the Mainsail" |
| Commit | [`f6db905`](https://github.com/ArkEcosystem/mainsail/tree/f6db905adb2769cb4a9578ec7c58f761c3f69547) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 2,024 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 38 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 27 | The code follows the rule |
| Open | 6 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 5 | The rule does not concern this place or the installed version |
| **Total** | **38** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [ArkEcosystem__mainsail.csv](ArkEcosystem__mainsail.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 6 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **6** | |

<details>
<summary>All 6 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PINO-003` | [packages/logger-pino/source/driver.ts:69](https://github.com/ArkEcosystem/mainsail/blob/f6db905adb2769cb4a9578ec7c58f761c3f69547/packages/logger-pino/source/driver.ts#L69) | Cannot verify pino#default transport |
| 2 | `TYPEORM-011` | [packages/api-database/source/migrations.ts:46](https://github.com/ArkEcosystem/mainsail/blob/f6db905adb2769cb4a9578ec7c58f761c3f69547/packages/api-database/source/migrations.ts#L46) | Unresolved argument of typeorm#DataSource |
| 3 | `TYPEORM-011` | [packages/api-database/source/migrations.ts:49](https://github.com/ArkEcosystem/mainsail/blob/f6db905adb2769cb4a9578ec7c58f761c3f69547/packages/api-database/source/migrations.ts#L49) | Unresolved argument of typeorm#DataSource |
| 4 | `TYPEORM-011` | [packages/api-database/source/migrations.ts:58](https://github.com/ArkEcosystem/mainsail/blob/f6db905adb2769cb4a9578ec7c58f761c3f69547/packages/api-database/source/migrations.ts#L58) | Unresolved argument of typeorm#DataSource |
| 5 | `ZOD-027` | [packages/test-runner/source/assert.ts:96](https://github.com/ArkEcosystem/mainsail/blob/f6db905adb2769cb4a9578ec7c58f761c3f69547/packages/test-runner/source/assert.ts#L96) | Unresolved argument of zod#z.object |
| 6 | `ZOD-027` | [packages/test-runner/source/assert.ts:119](https://github.com/ArkEcosystem/mainsail/blob/f6db905adb2769cb4a9578ec7c58f761c3f69547/packages/test-runner/source/assert.ts#L119) | Unresolved argument of zod#z.object |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.3.0 | 0 | 12 | 0 | 3 |
| `typeorm` | 1.1.4 | 0 | 8 | 3 | 0 |
| `pino` | 10.4.0 | 0 | 4 | 1 | 2 |
| `pg` | 8.23.1 | 0 | 2 | 0 | 0 |
| `zod` | 4.6.7 | 0 | 0 | 2 | 0 |
| `date-fns` | 4.4.0 | 0 | 1 | 0 | 0 |
| **Total** | | **0** | **27** | **6** | **5** |

<details>
<summary>Results by rule (19 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 0 | 0 |
| [`EXPRESS-002`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/package.json#L82-L84) | 0 | 3 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 3 | 0 | 0 |
| [`EXPRESS-007`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/response.js#L65-L77) | 0 | 2 | 0 | 0 |
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 3 |
| [`EXPRESS-022`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L471-L482) | 0 | 4 | 0 | 0 |
| [`PG-003`](https://github.com/brianc/node-postgres/blob/0980cefebe0ae461da8883703be049fe13ca96cf/packages/pg/package.json#L72-L74) | 0 | 2 | 0 | 0 |
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 1 | 0 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |
| [`TYPEORM-001`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/package.json#L199-L201) | 0 | 2 | 0 | 0 |
| [`TYPEORM-011`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L531-L535) | 0 | 0 | 3 | 0 |
| [`TYPEORM-012`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/query-runner/QueryRunner.ts#L131) | 0 | 4 | 0 | 0 |
| [`TYPEORM-013`](https://github.com/typeorm/typeorm/blob/a68efbacdfceca3f2b76ffcbdf7de7c1ab8b09a5/packages/typeorm/src/data-source/DataSource.ts#L137-L155) | 0 | 2 | 0 | 0 |
| [`ZOD-027`](https://github.com/colinhacks/zod/blob/b500a2ee95134f81d74da7911d7378dd2853d042/packages/zod/src/v4/classic/schemas.ts#L1731-L1741) | 0 | 0 | 2 | 0 |

</details>

## Not covered

- **No rule pack.** 131 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chainsafe/bls`, `@chainsafe/bls-keystore`, `@chainsafe/blst`, `@eslint/compat`, `@eslint/eslintrc`, `@eslint/js`, `@hapi/boom`, `@hapi/hapi`, `@hapi/sntp`, `@napi-rs/cli`, `@noble/curves`, `@scure/bip39`, `@types/better-sqlite3`, `@types/capture-console`, `@types/chance`, `@types/fast-levenshtein`, `@types/fs-extra`, `@types/hapi__sntp`, `@types/is-ci`, `@types/listr`, `@types/log-process-errors`, `@types/memoizee`, `@types/micromatch`, `@types/node`, `@types/pg`, `@types/prompts`, `@types/pump`, `@types/pumpify`, `@types/readable-stream`, `@types/seedrandom`, `@types/semver`, `@types/sinon`, `@types/split2`, `@types/tmp`, `@types/ws`, `@types/yargs-parser`, `ajv`, `ajv-formats`, `ajv-keywords`, `bcrypto`, `better-sqlite3`, `bip39`, `bls12-381-keygen`, `boxen`, `bstring`, `c8`, `capture-console`, `chalk`, `cli-table3`, `colorette`, `cron`, `cross-env`, `dayjs`, `deepmerge`, `depcheck`, `env-paths`, `envfile`, `eslint`, `eslint-plugin-import`, `eslint-plugin-perfectionist`, `eslint-plugin-prettier`, `eslint-plugin-promise`, `eslint-plugin-sonarjs`, `eslint-plugin-unicorn`, `eslint-plugin-unused-imports`, `esmock`, `ethers`, `execa`, `fast-copy`, `fast-levenshtein`, `fast-sort`, `fs-extra`, `glob`, `got`, `heap-js`, `husky`, `inversify`, `ipaddr.js`, `joi`, `kleur`, `latest-version`, `lerna`, `lint-staged`, `listr`, `lmdb`, `log-process-errors`, `long`, `lowdb`, `lru-cache`, `madge`, `memoizee`, `micromatch`, `moment-timezone`, `monocart-coverage-reports`, `nock`, `nodejs-tail`, `npm-check-updates`, `ora`, `pino-pretty`, `prettier`, `pretty-ms`, `prompts`, `protobufjs`, `protobufjs-cli`, `pump`, `pumpify`, `rate-limiter-flexible`, `read-last-lines`, `readable-stream`, `reflect-metadata`, `rotating-file-stream`, `semver`, `sinon`, `sort-package-json`, `split2`, `tar`, `tmp`, `tsx`, `type-fest`, `typedoc`, `typescript`, `typescript-eslint`, `typescript-native`, `typesync`, `uuid`, `uvu`, `viem`, `wif`, `ws`, `yaml`, `yargs-parser`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/ArkEcosystem/mainsail.git
cd mainsail
git checkout f6db905adb2769cb4a9578ec7c58f761c3f69547
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
