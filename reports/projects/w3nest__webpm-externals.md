# w3nest/webpm-externals

The scan reported 5 warnings. The review gave each of them a verdict: 1 right, 4 unclear.

| | |
|---|---|
| Project | [w3nest/webpm-externals](https://github.com/w3nest/webpm-externals) |
| Commit | [`9072586`](https://github.com/w3nest/webpm-externals/tree/90725861e2edca2ab26be32ad44cc163eda898bc) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 314 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 5 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 5 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **5** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [w3nest__webpm-externals.csv](w3nest__webpm-externals.csv).

## Findings

### 1. Warning: `RXJS-011`, 5 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.5.6, 7.8.1, 7.8.2 |
| Review | Unclear: 4, Confirmed by a script: 1 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 5 places</summary>

- [rxjs/7.5.6/src/index.ts:2](https://github.com/w3nest/webpm-externals/blob/90725861e2edca2ab26be32ad44cc163eda898bc/rxjs/7.5.6/src/index.ts#L2): unclear. The whole module is re-exported or loaded as a namespace on purpose.
- [rxjs/7.5.6/src/index.ts:4](https://github.com/w3nest/webpm-externals/blob/90725861e2edca2ab26be32ad44cc163eda898bc/rxjs/7.5.6/src/index.ts#L4): unclear. The whole module is re-exported or loaded as a namespace on purpose.
- [rxjs/7.8.1/src/index.ts:7](https://github.com/w3nest/webpm-externals/blob/90725861e2edca2ab26be32ad44cc163eda898bc/rxjs/7.8.1/src/index.ts#L7): unclear. The whole module is re-exported or loaded as a namespace on purpose.
- [rxjs/7.8.1/src/tests/common.ts:10](https://github.com/w3nest/webpm-externals/blob/90725861e2edca2ab26be32ad44cc163eda898bc/rxjs/7.8.1/src/tests/common.ts#L10): right
- [rxjs/7.8.2/src/operators.ts:1](https://github.com/w3nest/webpm-externals/blob/90725861e2edca2ab26be32ad44cc163eda898bc/rxjs/7.8.2/src/operators.ts#L1): unclear. The whole module is re-exported or loaded as a namespace on purpose.

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 6.5.5, 7.5.6, 7.8.1, 7.8.2 | 5 | 0 | 0 | 0 |
| **Total** | | **5** | **0** | **0** | **0** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 5 | 0 | 0 | 0 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `rxjs` 6.5.5 (rules cover 7.x).
- **Compiled files.** 2 bundled or binary files were left out.
- **Large repository.** 1 packages were left out because the repository is over the size limit.
- **Not checked:** `typescript/4.7.4` (too much source for one run (110 MB)).
- **No rule pack.** 38 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@types/jest`, `@types/node`, `@types/webpack`, `@w3nest/http-clients`, `@w3nest/webpm-client`, `@youwol/cdn-client`, `@youwol/eslint-config`, `@youwol/http-clients`, `@youwol/jest-preset`, `@youwol/prettier-config`, `@youwol/tsconfig`, `@youwol/webpm-client`, `canvas`, `clean-css-cli`, `cpx`, `crypto-browserify`, `del-cli`, `eslint`, `eslint-config-prettier`, `eslint-plugin-jest`, `isomorphic-fetch`, `jest`, `jest-environment-jsdom`, `jest-esm-transformer`, `jest-junit`, `prettier`, `prettier-plugin-properties`, `replace-in-file`, `ts-jest`, `ts-loader`, `ts-node`, `tsx`, `typedoc`, `typescript-eslint`, `url`, `webpack`, `webpack-bundle-analyzer`, `webpack-cli`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/w3nest/webpm-externals.git
cd webpm-externals
git checkout 90725861e2edca2ab26be32ad44cc163eda898bc
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
