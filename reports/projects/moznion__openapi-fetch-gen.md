# moznion/openapi-fetch-gen

The scan reported no problems. 16 of the 17 checks stayed open.

| | |
|---|---|
| Project | [moznion/openapi-fetch-gen](https://github.com/moznion/openapi-fetch-gen), "Generate TypeScript API client from OpenAPI TypeScript interface definitions created by openapi-typescript" |
| Commit | [`1b2ec9e`](https://github.com/moznion/openapi-fetch-gen/tree/1b2ec9ee05d240a7488177dee821b1aa950626f7) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 17 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 16 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **17** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [moznion__openapi-fetch-gen.csv](moznion__openapi-fetch-gen.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 16 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **16** | |

<details>
<summary>All 16 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAPI-FETCH-005` | [src/test\_resources/expected\_client.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client.ts#L12) | Cannot verify openapi-fetch#default fetch |
| 2 | `OPENAPI-FETCH-005` | [src/test\_resources/expected\_client\_with\_operation\_id.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_operation_id.ts#L12) | Cannot verify openapi-fetch#default fetch |
| 3 | `OPENAPI-FETCH-005` | [src/test\_resources/expected\_client\_with\_options.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_options.ts#L12) | Cannot verify openapi-fetch#default fetch |
| 4 | `OPENAPI-FETCH-005` | [src/test\_resources/expected\_client\_with\_parse\_as\_mapping.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_parse_as_mapping.ts#L12) | Cannot verify openapi-fetch#default fetch |
| 5 | `OPENAPI-FETCH-006` | [src/test\_resources/expected\_client.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client.ts#L12) | Cannot verify openapi-fetch#default bodySerializer |
| 6 | `OPENAPI-FETCH-006` | [src/test\_resources/expected\_client\_with\_operation\_id.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_operation_id.ts#L12) | Cannot verify openapi-fetch#default bodySerializer |
| 7 | `OPENAPI-FETCH-006` | [src/test\_resources/expected\_client\_with\_options.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_options.ts#L12) | Cannot verify openapi-fetch#default bodySerializer |
| 8 | `OPENAPI-FETCH-006` | [src/test\_resources/expected\_client\_with\_parse\_as\_mapping.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_parse_as_mapping.ts#L12) | Cannot verify openapi-fetch#default bodySerializer |
| 9 | `OPENAPI-FETCH-007` | [src/test\_resources/expected\_client.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client.ts#L12) | Cannot verify openapi-fetch#default querySerializer |
| 10 | `OPENAPI-FETCH-007` | [src/test\_resources/expected\_client\_with\_operation\_id.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_operation_id.ts#L12) | Cannot verify openapi-fetch#default querySerializer |
| 11 | `OPENAPI-FETCH-007` | [src/test\_resources/expected\_client\_with\_options.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_options.ts#L12) | Cannot verify openapi-fetch#default querySerializer |
| 12 | `OPENAPI-FETCH-007` | [src/test\_resources/expected\_client\_with\_parse\_as\_mapping.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_parse_as_mapping.ts#L12) | Cannot verify openapi-fetch#default querySerializer |
| 13 | `OPENAPI-FETCH-008` | [src/test\_resources/expected\_client.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client.ts#L12) | Unresolved argument of openapi-fetch#default |
| 14 | `OPENAPI-FETCH-008` | [src/test\_resources/expected\_client\_with\_operation\_id.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_operation_id.ts#L12) | Unresolved argument of openapi-fetch#default |
| 15 | `OPENAPI-FETCH-008` | [src/test\_resources/expected\_client\_with\_options.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_options.ts#L12) | Unresolved argument of openapi-fetch#default |
| 16 | `OPENAPI-FETCH-008` | [src/test\_resources/expected\_client\_with\_parse\_as\_mapping.ts:12](https://github.com/moznion/openapi-fetch-gen/blob/1b2ec9ee05d240a7488177dee821b1aa950626f7/src/test_resources/expected_client_with_parse_as_mapping.ts#L12) | Unresolved argument of openapi-fetch#default |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `openapi-fetch` | 0.17.0 | 0 | 0 | 16 | 0 |
| `vitest` | 4.1.10 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **0** | **16** | **1** |

<details>
<summary>Results by rule (5 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 4 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 4 | 0 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 4 | 0 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 0 | 4 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.10 (rules cover 5.x).
- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@types/node`, `@types/tmp`, `commander`, `openapi-typescript`, `tmp`, `ts-morph`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/moznion/openapi-fetch-gen.git
cd openapi-fetch-gen
git checkout 1b2ec9ee05d240a7488177dee821b1aa950626f7
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
