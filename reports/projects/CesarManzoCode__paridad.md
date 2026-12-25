# CesarManzoCode/paridad

The scan reported no problems. 1 of the 5 checks stayed open.

| | |
|---|---|
| Project | [CesarManzoCode/paridad](https://github.com/CesarManzoCode/paridad) |
| Commit | [`c293e8e`](https://github.com/CesarManzoCode/paridad/tree/c293e8e389aa82d19b675c19c669ec8d6c75b860) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 132 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 4 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **5** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [CesarManzoCode__paridad.csv](CesarManzoCode__paridad.csv). Some rows look the same, because a rule can make several checks on one line, for example one per argument.

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RESEND-004` | [harness/oracle/official\_node.ts:43](https://github.com/CesarManzoCode/paridad/blob/c293e8e389aa82d19b675c19c669ec8d6c75b860/harness/oracle/official_node.ts#L43) | A condition decides whether resend#Resend runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `react` | 19.3.1 | 0 | 3 | 0 | 0 |
| `resend` | 6.39.0 | 0 | 1 | 1 | 0 |
| `react-dom` | 19.3.1 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **4** | **1** | **0** |

<details>
<summary>Results by rule (2 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`REACT-001`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react/src/jsx/ReactJSXElement.js#L610-L624) | 0 | 3 | 0 | 0 |
| [`RESEND-004`](https://github.com/resend/resend-node/blob/661d35a1f91fc9505e0a2c6c7c84abb45a3f6b11/src/resend.ts#L96-L127) | 0 | 1 | 1 | 0 |

</details>

## Not covered

- **No matching code.** The rules for `react-dom` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 15 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@microsoft/api-extractor`, `@modelcontextprotocol/conformance`, `@modelcontextprotocol/sdk`, `@react-email/components`, `@react-email/render`, `@stoplight/prism-cli`, `@types/node`, `@types/react`, `ajv`, `esbuild`, `resend-cli`, `typescript`, `verdaccio`, `vnu-jar`, `yaml`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/CesarManzoCode/paridad.git
cd paridad
git checkout c293e8e389aa82d19b675c19c669ec8d6c75b860
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
