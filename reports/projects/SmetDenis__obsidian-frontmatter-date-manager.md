# SmetDenis/obsidian-frontmatter-date-manager

The scan reported no problems. 8 of the 60 checks stayed open.

| | |
|---|---|
| Project | [SmetDenis/obsidian-frontmatter-date-manager](https://github.com/SmetDenis/obsidian-frontmatter-date-manager), "Automatically update created, modified, and last-viewed dates in frontmatter when editing notes." |
| Commit | [`b967a38`](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/tree/b967a38e341fc4c43907a8fbb1a478c2a416c1a3) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 126 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 60 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 0 | Code Assist found that the code breaks the rule |
| Passed | 3 | The code follows the rule |
| Open | 8 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 49 | The rule does not concern this place or the installed version |
| **Total** | **60** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [SmetDenis__obsidian-frontmatter-date-manager.csv](SmetDenis__obsidian-frontmatter-date-manager.csv).

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 4 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| A module or registration cannot be read | 4 | It is added in a way that the source does not show completely. |
| **Total** | **8** | |

<details>
<summary>All 8 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `DATEFNS-008` | [src/ReformatDateModal.ts:119](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/b967a38e341fc4c43907a8fbb1a478c2a416c1a3/src/ReformatDateModal.ts#L119) | Unresolved argument of date-fns#format |
| 2 | `DATEFNS-008` | [src/Settings.ts:1231](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/b967a38e341fc4c43907a8fbb1a478c2a416c1a3/src/Settings.ts#L1231) | Unresolved argument of date-fns#format |
| 3 | `DATEFNS-008` | [src/\_\_tests\_\_/parseDateValueWithZone.test.ts:15](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/b967a38e341fc4c43907a8fbb1a478c2a416c1a3/src/__tests__/parseDateValueWithZone.test.ts#L15) | A condition decides whether date-fns#format runs |
| 4 | `DATEFNS-008` | [src/\_\_tests\_\_/slashDateAmbiguity.test.ts:12](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/b967a38e341fc4c43907a8fbb1a478c2a416c1a3/src/__tests__/slashDateAmbiguity.test.ts#L12) | A condition decides whether date-fns#format runs |
| 5 | `DATEFNS-008` | [src/\_\_tests\_\_/slashDateAmbiguity.test.ts:14](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/b967a38e341fc4c43907a8fbb1a478c2a416c1a3/src/__tests__/slashDateAmbiguity.test.ts#L14) | A condition decides whether date-fns#format runs |
| 6 | `DATEFNS-008` | [src/main.ts:324](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/b967a38e341fc4c43907a8fbb1a478c2a416c1a3/src/main.ts#L324) | Unresolved argument of date-fns#format |
| 7 | `DATEFNS-009` | [src/utils.ts:163](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/b967a38e341fc4c43907a8fbb1a478c2a416c1a3/src/utils.ts#L163) | Unresolved argument of date-fns#parseISO |
| 8 | `DATEFNS-011` | [src/main.ts:293](https://github.com/SmetDenis/obsidian-frontmatter-date-manager/blob/b967a38e341fc4c43907a8fbb1a478c2a416c1a3/src/main.ts#L293) | A condition decides whether date-fns#parse runs |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `vitest` | 4.1.8 | 0 | 0 | 0 | 49 |
| `date-fns` | 4.4.0 | 0 | 3 | 8 | 0 |
| **Total** | | **0** | **3** | **8** | **49** |

<details>
<summary>Results by rule (6 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`DATEFNS-008`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/format/index.ts#L346-L376) | 0 | 1 | 6 | 0 |
| [`DATEFNS-009`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parseISO/index.ts#L52-L59) | 0 | 0 | 1 | 0 |
| [`DATEFNS-011`](https://github.com/date-fns/date-fns/blob/cd53d2538cfa318404eff7ade6449b49bf34562e/pkgs/core/src/parse/index.ts#L361-L389) | 0 | 2 | 1 | 0 |
| [`VITEST-001`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/spy/src/index.ts#L382-L394) | 0 | 0 | 0 | 17 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 21 |
| [`VITEST-008`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/integrations/mock/timers.ts#L164-L193) | 0 | 0 | 0 | 11 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.8 (rules cover 5.x).
- **No rule pack.** 29 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@date-fns/tz`, `@eslint-community/eslint-plugin-eslint-comments`, `@eslint/js`, `@eslint/json`, `@types/node`, `@wdio/cli`, `@wdio/globals`, `@wdio/local-runner`, `@wdio/mocha-framework`, `browserslist`, `chokidar`, `esbuild`, `esbuild-copy-static-files`, `esbuild-plugin-copy`, `esbuild-plugin-replace`, `eslint-plugin-obsidianmd`, `fs-jetpack`, `globals`, `jiti`, `js-sha256`, `lightningcss`, `obsidian`, `picomatch`, `prettier`, `tslib`, `typescript`, `typescript-eslint`, `wdio-obsidian-reporter`, `wdio-obsidian-service`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/SmetDenis/obsidian-frontmatter-date-manager.git
cd obsidian-frontmatter-date-manager
git checkout b967a38e341fc4c43907a8fbb1a478c2a416c1a3
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
