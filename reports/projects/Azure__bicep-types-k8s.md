# Azure/bicep-types-k8s

The scan reported no problems. 2 of the 10 checks stayed open.

| | |
|---|---|
| Project | [Azure/bicep-types-k8s](https://github.com/Azure/bicep-types-k8s) |
| Commit | [`56e7b1d`](https://github.com/Azure/bicep-types-k8s/tree/56e7b1da12376b665216b2864ccff33767941377) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 21 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 10 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **10** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Azure__bicep-types-k8s.csv](Azure__bicep-types-k8s.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 2 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **2** | |

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PINO-002` | [src/generator/src/logging.ts:60](https://github.com/Azure/bicep-types-k8s/blob/56e7b1da12376b665216b2864ccff33767941377/src/generator/src/logging.ts#L60) | Cannot verify pino#default customLevels |
| 2 | `PINO-003` | [src/generator/src/logging.ts:60](https://github.com/Azure/bicep-types-k8s/blob/56e7b1da12376b665216b2864ccff33767941377/src/generator/src/logging.ts#L60) | Cannot verify pino#default transport |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `pino` | 10.4.0 | 0 | 6 | 2 | 2 |
| **Total** | | **0** | **6** | **2** | **2** |

<details>
<summary>Results by rule (8 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 1 | 0 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 1 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 1 | 0 |
| [`PINO-006`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 3 | 0 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 0 | 1 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 0 | 1 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 1 | 0 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@autorest/codemodel`, `@autorest/core`, `@autorest/extension-base`, `@autorest/modelerfour`, `@azure/bicep-types`, `@ts-common/commonmark-to-markdown`, `@types/async`, `@types/jest`, `@types/js-yaml`, `@types/lodash`, `@types/node`, `@types/yargs`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `async`, `autorest`, `colors`, `dir-compare`, `eslint`, `eslint-plugin-header`, `eslint-plugin-jest`, `jest`, `jest-util`, `js-yaml`, `lodash`, `pino-pretty`, `ts-jest`, `ts-node`, `typescript`, `yargs`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Azure/bicep-types-k8s.git
cd bicep-types-k8s
git checkout 56e7b1da12376b665216b2864ccff33767941377
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
