# norandiaconu/angular-fundamentals

The scan reported 4 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [norandiaconu/angular-fundamentals](https://github.com/norandiaconu/angular-fundamentals) |
| Commit | [`7904c12`](https://github.com/norandiaconu/angular-fundamentals/tree/7904c12376ac37efcf4d2dd708bc30e6b71c86c4) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 47 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 14 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 4 | Code Assist found that the code breaks the rule |
| Passed | 6 | The code follows the rule |
| Open | 0 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 4 | The rule does not concern this place or the installed version |
| **Total** | **14** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [norandiaconu__angular-fundamentals.csv](norandiaconu__angular-fundamentals.csv).

## Findings

### 1. Warning: `RXJS-011`, 4 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.2 |
| Review | Confirmed by a script |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>All 4 places</summary>

- [src/app/angular-pro/angular-pro.component.ts:14](https://github.com/norandiaconu/angular-fundamentals/blob/7904c12376ac37efcf4d2dd708bc30e6b71c86c4/src/app/angular-pro/angular-pro.component.ts#L14)
- [src/app/passenger-dashboard/passenger-viewer/passenger-viewer.component.ts:5](https://github.com/norandiaconu/angular-fundamentals/blob/7904c12376ac37efcf4d2dd708bc30e6b71c86c4/src/app/passenger-dashboard/passenger-viewer/passenger-viewer.component.ts#L5)
- [src/app/rxjs-basics/rxjs-basics.component.ts:20](https://github.com/norandiaconu/angular-fundamentals/blob/7904c12376ac37efcf4d2dd708bc30e6b71c86c4/src/app/rxjs-basics/rxjs-basics.component.ts#L20)
- [src/app/rxjs-projects/rxjs-projects.component.ts:3](https://github.com/norandiaconu/angular-fundamentals/blob/7904c12376ac37efcf4d2dd708bc30e6b71c86c4/src/app/rxjs-projects/rxjs-projects.component.ts#L3)

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.8.2 | 4 | 6 | 0 | 0 |
| `vitest` | 4.1.12 | 0 | 0 | 0 | 4 |
| **Total** | | **4** | **6** | **0** | **4** |

<details>
<summary>Results by rule (3 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`RXJS-001`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/pluck.ts#L89-L93) | 0 | 6 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 4 | 0 | 0 | 0 |
| [`VITEST-002`](https://github.com/vitest-dev/vitest/blob/a718e12109d7b98bac10c9f376dfeb6fe1ec309f/packages/vitest/src/runtime/runner/hooks.ts#L74-L203) | 0 | 0 | 0 | 4 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vitest` 4.1.12 (rules cover 5.x).
- **Compiled files.** 2 bundled or binary files were left out.
- **No rule pack.** 18 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@angular/build`, `@angular/cli`, `@angular/common`, `@angular/compiler`, `@angular/compiler-cli`, `@angular/core`, `@angular/forms`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`, `@angular/router`, `angular-eslint`, `eslint`, `eslint-plugin-import`, `jsdom`, `json-server`, `npm-run-all2`, `prettier`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/norandiaconu/angular-fundamentals.git
cd angular-fundamentals
git checkout 7904c12376ac37efcf4d2dd708bc30e6b71c86c4
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
