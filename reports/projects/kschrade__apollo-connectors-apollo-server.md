# kschrade/apollo-connectors-apollo-server

The scan reported no problems.

| | |
|---|---|
| Project | [kschrade/apollo-connectors-apollo-server](https://github.com/kschrade/apollo-connectors-apollo-server), "Generate a runnable Apollo Server from an Apollo Connectors schema" |
| Commit | [`61567ec`](https://github.com/kschrade/apollo-connectors-apollo-server/tree/61567ec1577e0d5344af0b1c022ac843688c040b) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 9 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 22 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 22 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **22** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [kschrade__apollo-connectors-apollo-server.csv](kschrade__apollo-connectors-apollo-server.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `graphql` | 17.1.0 | 0 | 18 | 0 | 0 |
| `vitest` | 5.1.2 | 0 | 4 | 0 | 0 |
| `@apollo/server` | 6.0.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **22** | **0** | **0** |

<details>
<summary>Results by rule (4 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`GRAPHQL-016`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L103-L107) | 0 | 6 | 0 | 0 |
| [`GRAPHQL-017`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L1861-L1867) | 0 | 6 | 0 | 0 |
| [`GRAPHQL-018`](https://github.com/graphql/graphql-js/blob/a58e1fb9c38e3483ee7ac9380e11cd1715ebe5e6/src/language/parser.ts#L142-L156) | 0 | 6 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 4 | 0 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `@apollo/server` found no place to check. This does not mean that their use is correct.
- **Version not found.** The lock file does not show a usable version of `@apollo/server`, `graphql`, so their rules did not run.
- **No rule pack.** 4 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@graphql-mesh/json-selection`, `@types/node`, `tsx`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/kschrade/apollo-connectors-apollo-server.git
cd apollo-connectors-apollo-server
git checkout 61567ec1577e0d5344af0b1c022ac843688c040b
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
