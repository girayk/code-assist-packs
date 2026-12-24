# nathonius/obsidian-trello

The scan reported 10 warnings. Nobody has reviewed the warnings yet.

| | |
|---|---|
| Project | [nathonius/obsidian-trello](https://github.com/nathonius/obsidian-trello), "Connect an existing or new Trello card to an Obsidian note. Once connected, see basic info, add and view comments, and check off checklist items." |
| Commit | [`18c15f4`](https://github.com/nathonius/obsidian-trello/tree/18c15f4ef59f4656e9be1bd0fe59a4b002388dde) |
| Checked with | Code Assist 0.1.0-pre.20, rule packs [v2026.12.24](https://github.com/girayk/code-assist-packs/tree/v2026.12.24) |
| Test date | 2026-12-24 |
| Source files | 25 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 28 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 10 | Code Assist found that the code breaks the rule |
| Passed | 17 | The code follows the rule |
| Open | 1 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 0 | The rule does not concern this place or the installed version |
| **Total** | **28** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [nathonius__obsidian-trello.csv](nathonius__obsidian-trello.csv).

## Findings

### 1. Warning: `RXJS-011`, 10 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Not reviewed |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 10 places</summary>

- [src/api.ts:20](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/api.ts#L20)
- [src/modal/board-select-modal.ts:2](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/modal/board-select-modal.ts#L2)
- [src/modal/card-create-modal.ts:7](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/modal/card-create-modal.ts#L7)
- [src/modal/customize-ui-modal.ts:3](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/modal/customize-ui-modal.ts#L3)
- [src/plugin.ts:23](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/plugin.ts#L23)
- [src/settings.ts:7](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/settings.ts#L7)
- [src/view/card-model.ts:11](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/view/card-model.ts#L11)
- [src/view/my-cards-view.ts:7](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/view/my-cards-view.ts#L7)
- [src/view/view-manager.ts:3](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/view/view-manager.ts#L3)
- [src/view/view.ts:14](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/view/view.ts#L14)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A value cannot be read with certainty | 1 | It is only known when the program runs, or the call sits behind a condition about the same value. |
| **Total** | **1** | |

<details>
<summary>All 1 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RXJS-006` | [src/plugin.ts:184](https://github.com/nathonius/obsidian-trello/blob/18c15f4ef59f4656e9be1bd0fe59a4b002388dde/src/plugin.ts#L184) | Unresolved argument of rxjs#firstValueFrom |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.8.2 | 10 | 17 | 1 | 0 |
| **Total** | | **10** | **17** | **1** | **0** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`RXJS-006`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/firstValueFrom.ts#L56-L75) | 0 | 1 | 1 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 0 | 16 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 10 | 0 | 0 | 0 |

</details>

## Not covered

- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@rollup/plugin-commonjs`, `@rollup/plugin-node-resolve`, `@rollup/plugin-replace`, `@rollup/plugin-terser`, `@rollup/plugin-typescript`, `@types/node`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `eslint`, `eslint-config-prettier`, `globals`, `husky`, `lint-staged`, `nanoid`, `obsidian`, `prettier`, `rollup`, `rollup-plugin-scss`, `sass`, `tslib`, `typescript`

</details>

## Reproduce

To repeat the scan, you need Code Assist 0.1.0-pre.20, whose repository is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/nathonius/obsidian-trello.git
cd obsidian-trello
git checkout 18c15f4ef59f4656e9be1bd0fe59a4b002388dde
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
