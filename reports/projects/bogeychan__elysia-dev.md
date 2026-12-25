# bogeychan/elysia-dev

The scan reported no problems.

| | |
|---|---|
| Project | [bogeychan/elysia-dev](https://github.com/bogeychan/elysia-dev), "Development tools for Elysia.js" |
| Commit | [`dc8f056`](https://github.com/bogeychan/elysia-dev/tree/dc8f056abd62d11cf2e75eebff77a8c9ba3b386e) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 46 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 18 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 18 | The rule does not concern this place or the installed version |
| **Total** | **18** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [bogeychan__elysia-dev.csv](bogeychan__elysia-dev.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `elysia` | 1.2.10 | 0 | 0 | 0 | 18 |
| **Total** | | **0** | **0** | **0** | **18** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 18 |

</details>

## Not covered

- **No rule pack.** 8 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysiajs/eden`, `@faker-js/faker`, `@types/bun`, `commander`, `consola`, `eslint`, `openapi-types`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/bogeychan/elysia-dev.git
cd elysia-dev
git checkout dc8f056abd62d11cf2e75eebff77a8c9ba3b386e
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
