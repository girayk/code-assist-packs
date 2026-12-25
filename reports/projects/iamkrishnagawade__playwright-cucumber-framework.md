# iamkrishnagawade/playwright-cucumber-framework

No rule applied to this repository, so it says nothing about the rules. The section "Not covered" gives the details.

| | |
|---|---|
| Project | [iamkrishnagawade/playwright-cucumber-framework](https://github.com/iamkrishnagawade/playwright-cucumber-framework) |
| Commit | [`d025b7d`](https://github.com/iamkrishnagawade/playwright-cucumber-framework/tree/d025b7dface91b606ab86cfe12c73995934c15ab) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 10 JavaScript and TypeScript files, not counting type declarations |

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `playwright` | 1.57.0 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **0** | **0** | **0** |

## Not covered

- **No matching code.** The rules for `playwright` found no place to check. This does not mean that their use is correct.
- **No rule pack.** 14 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@cucumber/cucumber`, `@playwright/test`, `@types/log4js`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `dotenv`, `eslint`, `eslint-config-prettier`, `eslint-plugin-prettier`, `log4js`, `prettier`, `ts-node`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/iamkrishnagawade/playwright-cucumber-framework.git
cd playwright-cucumber-framework
git checkout d025b7dface91b606ab86cfe12c73995934c15ab
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
