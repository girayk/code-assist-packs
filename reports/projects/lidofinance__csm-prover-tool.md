# lidofinance/csm-prover-tool

The scan reported no problems. 2 of the 9 checks stayed open.

| | |
|---|---|
| Project | [lidofinance/csm-prover-tool](https://github.com/lidofinance/csm-prover-tool), "Tool for proving info from CL through EL for CSM validators" |
| Commit | [`2cf3547`](https://github.com/lidofinance/csm-prover-tool/tree/2cf3547e6993debde1a891de93604bb55ca8530e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 92 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 9 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **9** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [lidofinance__csm-prover-tool.csv](lidofinance__csm-prover-tool.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `NEST-HEALTH-002` | [src/common/health/health.controller.ts:21](https://github.com/lidofinance/csm-prover-tool/blob/2cf3547e6993debde1a891de93604bb55ca8530e/src/common/health/health.controller.ts#L21) | Unresolved unit value |
| 2 | `NEST-HEALTH-006` | [src/common/health/readiness.service.ts:17](https://github.com/lidofinance/csm-prover-tool/blob/2cf3547e6993debde1a891de93604bb55ca8530e/src/common/health/readiness.service.ts#L17) | Cannot verify @nestjs/terminus#HealthIndicatorService.check status |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `@nestjs/config` | 12.0.1 | 0 | 2 | 0 | 1 |
| `@nestjs/terminus` | 12.1.0 | 0 | 0 | 2 | 0 |
| `@nestjs/cli` | 11.0.24 | 0 | 0 | 0 | 1 |
| `@nestjs/core` | 11.2.7 | 0 | 0 | 0 | 1 |
| `@nestjs/testing` | 11.2.7 | 0 | 0 | 0 | 1 |
| `supertest` | 7.3.1 | 0 | 1 | 0 | 0 |
| `rxjs` | 7.8.2 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **3** | **2** | **4** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`NEST-CLI-001`](https://github.com/nestjs/nest-cli/blob/05f04311b3bf7ad5e0f5eb497eaf39d2bbeecf7c/lib/configuration/nest-configuration.loader.ts#L39-L47) | 0 | 0 | 0 | 1 |
| [`NEST-CONFIG-001`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L215-L236) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-004`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/config.module.ts#L214-L223) | 0 | 1 | 0 | 0 |
| [`NEST-CONFIG-005`](https://github.com/nestjs/config/blob/c264bc814aaaebbae3b126b097e37c6edab7eab5/lib/utils/validate-with-schema.util.ts#L35-L43) | 0 | 0 | 0 | 1 |
| [`NEST-HEALTH-002`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/utils/units.ts#L57-L68) | 0 | 0 | 1 | 0 |
| [`NEST-HEALTH-006`](https://github.com/nestjs/terminus/blob/1008495fcb0d5d6fff0da65a70537c53d8c7a2c3/lib/health-indicator/service/health-indicator-session.ts#L32-L40) | 0 | 0 | 1 | 0 |
| [`NEST-NODE-001`](https://github.com/nestjs/nest/blob/v12.7.2/packages/core/package.json) | 0 | 0 | 0 | 1 |
| [`NEST-TEST-002`](https://github.com/nestjs/nest/blob/v12.7.2/packages/testing/test.ts#L11-L16) | 0 | 0 | 0 | 1 |
| [`SUPERTEST-003`](https://github.com/ladjs/supertest/blob/aff97e7c8eed2ff88d650f6b451f04a321790f88/package.json#L28-L30) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `@nestjs/cli` 11.0.24 (rules cover 12.x), `@nestjs/core` 11.2.7 (rules cover 12.x), `@nestjs/testing` 11.2.7 (rules cover 12.x).
- **No matching code.** The rules for `rxjs` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 48 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@chainsafe/persistent-merkle-tree`, `@chainsafe/ssz`, `@lodestar/params`, `@lodestar/types`, `@nestjs/common`, `@nestjs/platform-express`, `@nestjs/schematics`, `@openzeppelin/merkle-tree`, `@swc/cli`, `@swc/core`, `@swc/jest`, `@types/cli-progress`, `@types/express`, `@types/jest`, `@types/node`, `@types/supertest`, `@types/traverse`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `@wagmi/cli`, `@willsoto/nestjs-prometheus`, `class-transformer`, `class-validator`, `eslint`, `eslint-config-prettier`, `eslint-import-resolver-typescript`, `eslint-plugin-import`, `eslint-plugin-prettier`, `jest`, `lowdb`, `lru-cache`, `nest-commander`, `nest-commander-testing`, `nest-winston`, `ora`, `prettier`, `prom-client`, `reflect-metadata`, `source-map-support`, `traverse`, `ts-jest`, `ts-loader`, `ts-node`, `tsconfig-paths`, `typescript`, `undici`, `viem`, `winston`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/lidofinance/csm-prover-tool.git
cd csm-prover-tool
git checkout 2cf3547e6993debde1a891de93604bb55ca8530e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
