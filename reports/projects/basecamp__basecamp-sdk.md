# basecamp/basecamp-sdk

The scan reported no problems. 5 of the 157 checks stayed open.

| | |
|---|---|
| Project | [basecamp/basecamp-sdk](https://github.com/basecamp/basecamp-sdk), "TypeScript SDK for the Basecamp API" |
| Commit | [`03c95f0`](https://github.com/basecamp/basecamp-sdk/tree/03c95f04bc025364fddd82736943c205f0f742b4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 328 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 157 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 150 | The code follows the rule |
| Open | 5 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 2 | The rule does not concern this place or the installed version |
| **Total** | **157** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [basecamp__basecamp-sdk.csv](basecamp__basecamp-sdk.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **5** | |

<details>
<summary>All 5 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `OPENAPI-FETCH-005` | [typescript/src/client.ts:665](https://github.com/basecamp/basecamp-sdk/blob/03c95f04bc025364fddd82736943c205f0f742b4/typescript/src/client.ts#L665) | Cannot verify openapi-fetch#default fetch |
| 2 | `OPENAPI-FETCH-009` | [typescript/src/client.ts:694](https://github.com/basecamp/basecamp-sdk/blob/03c95f04bc025364fddd82736943c205f0f742b4/typescript/src/client.ts#L694) | Cannot verify openapi-fetch#default onRequest, onResponse, onError |
| 3 | `OPENAPI-FETCH-009` | [typescript/src/client.ts:696](https://github.com/basecamp/basecamp-sdk/blob/03c95f04bc025364fddd82736943c205f0f742b4/typescript/src/client.ts#L696) | Cannot verify openapi-fetch#default onRequest, onResponse, onError |
| 4 | `OPENAPI-FETCH-009` | [typescript/src/client.ts:703](https://github.com/basecamp/basecamp-sdk/blob/03c95f04bc025364fddd82736943c205f0f742b4/typescript/src/client.ts#L703) | Cannot verify openapi-fetch#default onRequest, onResponse, onError |
| 5 | `OPENAPI-FETCH-009` | [typescript/src/client.ts:706](https://github.com/basecamp/basecamp-sdk/blob/03c95f04bc025364fddd82736943c205f0f742b4/typescript/src/client.ts#L706) | A condition decides whether openapi-fetch#default runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 5.1.2 | 0 | 148 | 0 | 0 |
| `openapi-fetch` | 0.17.0 | 0 | 2 | 5 | 2 |
| **Total** | | **0** | **150** | **5** | **2** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 1 | 0 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 1 | 0 | 0 |
| [`OPENAPI-FETCH-009`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L314-L324) | 0 | 1 | 4 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 12 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 133 | 0 | 0 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 2 | 0 | 0 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 1 | 0 | 0 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `openapi-fetch`, so their rules did not run.
- **No rule pack.** 9 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/node`, `@vitest/coverage-v8`, `ajv`, `ajv-formats`, `msw`, `openapi-typescript`, `oxlint`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/basecamp/basecamp-sdk.git
cd basecamp-sdk
git checkout 03c95f04bc025364fddd82736943c205f0f742b4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
