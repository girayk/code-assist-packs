# aymaneallaoui/elysia-mastra-adapter

The scan reported no problems.

| | |
|---|---|
| Project | [aymaneallaoui/elysia-mastra-adapter](https://github.com/aymaneallaoui/elysia-mastra-adapter), "Production-ready Elysia server adapter for Mastra AI framework with full type safety" |
| Commit | [`a8eaf93`](https://github.com/aymaneallaoui/elysia-mastra-adapter/tree/a8eaf939ee507eb847cff004bbf02c3cfa86bf0d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 21 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 52 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 0 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 52 | The rule does not concern this place or the installed version |
| **Total** | **52** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [aymaneallaoui__elysia-mastra-adapter.csv](aymaneallaoui__elysia-mastra-adapter.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `elysia` | 1.4.21 | 0 | 0 | 0 | 52 |
| **Total** | | **0** | **0** | **0** | **52** |

<details>
<summary>Results by rule (1 rule)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`ELYSIA-004`](https://github.com/elysiajs/elysia/blob/e3e1697659c4cd8a0559bdea91acb8da0987834b/src/compose.ts#L649-L664) | 0 | 0 | 0 | 52 |

</details>

## Not covered

- **Version not found.** The lock file does not show a usable version of `elysia`, `jsonwebtoken`, `zod`, so their rules did not run.
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@elysiajs/swagger`, `@eslint/js`, `@mastra/core`, `@mastra/server`, `@semantic-release/changelog`, `@semantic-release/commit-analyzer`, `@semantic-release/git`, `@semantic-release/github`, `@semantic-release/npm`, `@semantic-release/release-notes-generator`, `@types/bun`, `@types/jsonwebtoken`, `conventional-changelog-conventionalcommits`, `cross-env`, `eslint`, `eslint-config-prettier`, `fast-check`, `prettier`, `semantic-release`, `typescript`, `typescript-eslint`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/aymaneallaoui/elysia-mastra-adapter.git
cd elysia-mastra-adapter
git checkout a8eaf939ee507eb847cff004bbf02c3cfa86bf0d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
