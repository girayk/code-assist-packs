# jokull/openapi-safe-fetch

The scan reported no problems.

| | |
|---|---|
| Project | [jokull/openapi-safe-fetch](https://github.com/jokull/openapi-safe-fetch), "The Result-native OpenAPI client for better-result users — every call returns Result&lt;T, E> where T is the 2xx and the schema's 4xx/5xx fold into E alongside network, decode, and client-side failure" |
| Commit | [`ca6406f`](https://github.com/jokull/openapi-safe-fetch/tree/ca6406f170edb4d8dfd05c2e4686024c3e587190) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 23 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 29 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 22 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **29** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [jokull__openapi-safe-fetch.csv](jokull__openapi-safe-fetch.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `openapi-fetch` | 0.17.0 | 0 | 22 | 0 | 6 |
| `hono` | 4.13.3 | 0 | 0 | 0 | 1 |
| `zod` | 4.4.3 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **22** | **0** | **7** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`HONO-001`](https://github.com/honojs/hono/blob/046600606d8022e313104beba4afcc04a25ec2d3/package.json#L373-L375) | 0 | 0 | 0 | 1 |
| [`OPENAPI-FETCH-004`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L281-L312) | 0 | 20 | 0 | 0 |
| [`OPENAPI-FETCH-005`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-006`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-007`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L37) | 0 | 0 | 0 | 2 |
| [`OPENAPI-FETCH-008`](https://github.com/openapi-ts/openapi-typescript/blob/5709d33a5977c4908b9e331f01cd0f9e181b1c37/packages/openapi-fetch/src/index.js#L24-L35) | 0 | 2 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `hono` 4.13.3 (rules cover 5.x).
- **No matching code.** The rules for `zod` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 11 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@arethetypeswrong/core`, `@hono/zod-openapi`, `@types/bun`, `better-result`, `openapi-typescript`, `openapi-typescript-helpers`, `oxfmt`, `oxlint`, `publint`, `tsdown`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/jokull/openapi-safe-fetch.git
cd openapi-safe-fetch
git checkout ca6406f170edb4d8dfd05c2e4686024c3e587190
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
