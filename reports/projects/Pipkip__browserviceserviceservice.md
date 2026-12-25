# Pipkip/browserviceserviceservice

The scan reported no problems.

| | |
|---|---|
| Project | [Pipkip/browserviceserviceservice](https://github.com/Pipkip/browserviceserviceservice) |
| Commit | [`f5f4cdb`](https://github.com/Pipkip/browserviceserviceservice/tree/f5f4cdb8c4ee1a375f1d1ce0ba308e95404afdbf) |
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

Every check is listed in [Pipkip__browserviceserviceservice.csv](Pipkip__browserviceserviceservice.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `elysia` | 1.4.28 | 0 | 0 | 0 | 1 |
| **Total** | | **0** | **0** | **0** | **1** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 1 |

</details>

## Not covered

- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@babel/core`, `@babel/preset-env`, `@babel/preset-typescript`, `@elysiajs/static`, `@rollup/plugin-babel`, `@rollup/plugin-commonjs`, `@rollup/plugin-node-resolve`, `@types/bun`, `core-js`, `linkedom`, `regenerator-runtime`, `rollup`, `rollup-plugin-copy`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Pipkip/browserviceserviceservice.git
cd browserviceserviceservice
git checkout f5f4cdb8c4ee1a375f1d1ce0ba308e95404afdbf
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
