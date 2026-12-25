# Shubhdeep12/resend-cli

The scan reported no problems. 15 of the 74 checks stayed open.

| | |
|---|---|
| Project | [Shubhdeep12/resend-cli](https://github.com/Shubhdeep12/resend-cli), "CLI for Resend" |
| Commit | [`049160d`](https://github.com/Shubhdeep12/resend-cli/tree/049160d078008ac850550695068e1a416b560d3c) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 73 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 74 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 15 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 58 | The rule does not concern this place or the installed version |
| **Total** | **74** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Shubhdeep12__resend-cli.csv](Shubhdeep12__resend-cli.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 14 | It is added in a way that the source does not show completely. |
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **15** | |

<details>
<summary>All 15 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `PINO-001` | [src/lib/logger.ts:18](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L18) | A condition decides whether pino#default runs |
| 2 | `PINO-001` | [src/lib/logger.ts:29](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L29) | A condition decides whether pino#default runs |
| 3 | `PINO-002` | [src/lib/logger.ts:18](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L18) | A condition decides whether pino#default runs |
| 4 | `PINO-002` | [src/lib/logger.ts:29](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L29) | A condition decides whether pino#default runs |
| 5 | `PINO-003` | [src/lib/logger.ts:18](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L18) | A condition decides whether pino#default runs |
| 6 | `PINO-003` | [src/lib/logger.ts:29](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L29) | A condition decides whether pino#default runs |
| 7 | `PINO-007` | [src/lib/logger.ts:18](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L18) | A condition decides whether pino#default runs |
| 8 | `PINO-007` | [src/lib/logger.ts:29](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L29) | A condition decides whether pino#default runs |
| 9 | `PINO-009` | [src/lib/logger.ts:18](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L18) | A condition decides whether pino#default runs |
| 10 | `PINO-009` | [src/lib/logger.ts:29](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L29) | A condition decides whether pino#default runs |
| 11 | `PINO-010` | [src/lib/logger.ts:18](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L18) | A condition decides whether pino#default runs |
| 12 | `PINO-010` | [src/lib/logger.ts:29](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L29) | A condition decides whether pino#default runs |
| 13 | `PINO-011` | [src/lib/logger.ts:18](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L18) | A condition decides whether pino#default runs |
| 14 | `PINO-011` | [src/lib/logger.ts:29](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/logger.ts#L29) | A condition decides whether pino#default runs |
| 15 | `RESEND-004` | [src/lib/api.ts:16](https://github.com/Shubhdeep12/resend-cli/blob/049160d078008ac850550695068e1a416b560d3c/src/lib/api.ts#L16) | Unresolved argument of resend#Resend |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 3.0.5 | 0 | 0 | 0 | 58 |
| `pino` | 10.3.0 | 0 | 0 | 14 | 0 |
| `resend` | 6.9.2 | 0 | 1 | 1 | 0 |
| `zod` | 3.24.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **15** | **58** |

<details>
<summary>Results by rule (14 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PINO-001`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L355-L357) | 0 | 0 | 2 | 0 |
| [`PINO-002`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L164-L164) | 0 | 0 | 2 | 0 |
| [`PINO-003`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/tools.js#L329-L343) | 0 | 0 | 2 | 0 |
| [`PINO-007`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/transport.js#L214-L216) | 0 | 0 | 2 | 0 |
| [`PINO-009`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/pino.js#L165-L165) | 0 | 0 | 2 | 0 |
| [`PINO-010`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/levels.js#L218-L227) | 0 | 0 | 2 | 0 |
| [`PINO-011`](https://github.com/pinojs/pino/blob/b29dbe97820630e7128e464c50263b427965ec99/lib/redaction.js#L107-L114) | 0 | 0 | 2 | 0 |
| [`RESEND-001`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/package.json#L11-L13) | 0 | 1 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 0 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 3 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 46 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 1 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 7 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 3.0.5 (rules cover 5.x), `zod` 3.24.1 (rules cover 4.x).
- **No rule pack.** 19 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@changesets/cli`, `@clack/prompts`, `@stricli/auto-complete`, `@stricli/core`, `@types/asciichart`, `@types/node`, `@vitest/coverage-v8`, `asciichart`, `cli-table3`, `conf`, `dotenv`, `esbuild`, `picocolors`, `pino-pretty`, `postject`, `tsdown`, `typescript`, `vitest-fetch-mock`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Shubhdeep12/resend-cli.git
cd resend-cli
git checkout 049160d078008ac850550695068e1a416b560d3c
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
