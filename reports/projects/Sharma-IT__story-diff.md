# Sharma-IT/story-diff

The scan reported no problems.

| | |
|---|---|
| Project | [Sharma-IT/story-diff](https://github.com/Sharma-IT/story-diff), "Test-framework-agnostic visual regression testing for Storybook components using Puppeteer or Playwright" |
| Commit | [`0fd78ae`](https://github.com/Sharma-IT/story-diff/tree/0fd78ae3b8916f29d1b1d1e797212c50c637d9df) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 45 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 121 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 1 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 120 | The rule does not concern this place or the installed version |
| **Total** | **121** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [Sharma-IT__story-diff.csv](Sharma-IT__story-diff.csv).

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 3.2.4 | 0 | 0 | 0 | 118 |
| `react` | 18.3.1 | 0 | 0 | 0 | 2 |
| `playwright` | 1.59.1 | 0 | 1 | 0 | 0 |
| `react-dom` | 18.3.1 | 0 | 0 | 0 | 0 |
| `vite` | 5.4.21 | 0 | 0 | 0 | 0 |
| **Total** | | **0** | **1** | **0** | **120** |

<details>
<summary>Results by rule (9 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`PLAYWRIGHT-001`](https://github.com/microsoft/playwright/blob/4222ebe7f99e30789ee65f29b14ac9f29f7ff9bd/packages/playwright/package.json#L10-L12) | 0 | 1 | 0 | 0 |
| [`REACT-016`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberCommitEffects.js#L173-L176) | 0 | 0 | 0 | 1 |
| [`REACT-018`](https://github.com/react/react/blob/61aa00df822d0eb76d0362eb8b6fdd3527693efe/packages/react-reconciler/src/ReactFiberHooks.js#L336-L349) | 0 | 0 | 0 | 1 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 55 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 23 |
| [`VITEST-003`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L632-L635) | 0 | 0 | 0 | 3 |
| [`VITEST-004`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/vi.ts#L637-L691) | 0 | 0 | 0 | 20 |
| [`VITEST-007`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/package.json#L114-L116) | 0 | 0 | 0 | 1 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 16 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `react` 18.3.1 (rules cover 19.x), `react-dom` 18.3.1 (rules cover 19.x), `vite` 5.4.21 (rules cover 8.x), `vitest` 3.2.4 (rules cover 5.x).
- **No rule pack.** 30 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@eslint/js`, `@playwright/test`, `@storybook/react`, `@storybook/react-vite`, `@stryker-mutator/core`, `@stryker-mutator/vitest-runner`, `@types/jest`, `@types/node`, `@types/pixelmatch`, `@types/pngjs`, `@types/react`, `@types/react-dom`, `@vitest/coverage-v8`, `concurrently`, `eslint`, `eslint-config-prettier`, `eslint-plugin-functional`, `globals`, `husky`, `jest`, `pixelmatch`, `pngjs`, `prettier`, `puppeteer`, `storybook`, `ts-jest`, `ts-node`, `typescript`, `typescript-eslint`, `wait-on`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/Sharma-IT/story-diff.git
cd story-diff
git checkout 0fd78ae3b8916f29d1b1d1e797212c50c637d9df
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
