# FabianScheidt/did-document-solution

The scan reported no problems.

| | |
|---|---|
| Project | [FabianScheidt/did-document-solution](https://github.com/FabianScheidt/did-document-solution), "Signs DID documents, stores them and makes them available through did:web." |
| Commit | [`6cb6123`](https://github.com/FabianScheidt/did-document-solution/tree/6cb6123bdce815958b6e5de1d6fd5e4c87e7e2dc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 6 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 1 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 1 | The rule does not concern this place or the installed version |
| **Total** | **1** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [FabianScheidt__did-document-solution.csv](FabianScheidt__did-document-solution.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `express` | 5.2.1 | 0 | 0 | 0 | 1 |
| `supertest` | 7.1.4 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **1** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`EXPRESS-017`](https://github.com/expressjs/body-parser/blob/b4744d739e1e2e5257f2ddac31eed191aa5152a4/lib/utils.js#L57-L59) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No matching code.** The rules for `supertest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 10 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@fabianscheidt/did-web-verification-method-server`, `@fabianscheidt/verifiable-credential-signer`, `@types/express`, `@types/jsonld`, `@types/supertest`, `eslint`, `prettier`, `ts-node`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/FabianScheidt/did-document-solution.git
cd did-document-solution
git checkout 6cb6123bdce815958b6e5de1d6fd5e4c87e7e2dc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
