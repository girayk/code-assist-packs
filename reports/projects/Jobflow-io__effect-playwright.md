# Jobflow-io/effect-playwright

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [Jobflow-io/effect-playwright](https://github.com/Jobflow-io/effect-playwright), "An Effect-based Playwright library." |
| Commit | [`20c422c`](https://github.com/Jobflow-io/effect-playwright/tree/20c422c156f04d80fba74997bee0615b21833ba2) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 43 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `playwright` | 1.64.1 | 0 | 0 | 0 | 0 |
| `vite` | 8.3.6 | 0 | 0 | 0 | 0 |
| `vitest` | 5.1.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `playwright`, `vite`, `vitest` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 13 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@biomejs/biome`, `@effect/language-service`, `@effect/vitest`, `@playwright/test`, `@types/node`, `effect`, `pkg-pr-new`, `playwright-core`, `ts-morph`, `tsdown`, `tsx`, `typedoc`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Jobflow-io/effect-playwright.git
cd effect-playwright
git checkout 20c422c156f04d80fba74997bee0615b21833ba2
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
