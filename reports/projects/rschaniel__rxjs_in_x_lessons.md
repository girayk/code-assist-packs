# rschaniel/rxjs_in_x_lessons

The scan reported 153 warnings. The review confirmed all of them.

| | |
|---|---|
| Project | [rschaniel/rxjs_in_x_lessons](https://github.com/rschaniel/rxjs_in_x_lessons) |
| Commit | [`6b80086`](https://github.com/rschaniel/rxjs_in_x_lessons/tree/6b80086293204ff72858558629c8360f92d0be1d) |
| Checked with | Code Assist, development version of 2026-12-24 (after 0.1.0-pre.20, not published), rule packs at commit [`d3f28d8`](https://github.com/girayk/code-assist-packs/tree/d3f28d8ebf8a7a75d64d3539623dc305db5f0b06) after v2026.12.24 |
| Test date | 2026-12-25 |
| Source files | 201 JavaScript and TypeScript files, not counting type declarations |

## Results

Code Assist made 192 checks. A check is one rule applied to one place in the code.

| Outcome | Checks | Meaning |
|---|---:|---|
| Failed | 153 | Code Assist found that the code breaks the rule |
| Passed | 30 | The code follows the rule |
| Open | 2 | The source does not show enough to decide, so nothing is reported |
| Not applicable | 7 | The rule does not concern this place or the installed version |
| **Total** | **192** | |

An open check is not a pass. There may or may not be a problem at that place.

Every check is listed in [rschaniel__rxjs_in_x_lessons.csv](rschaniel__rxjs_in_x_lessons.csv).

## Findings

### 1. Warning: `RXJS-011`, 148 places

| | |
|---|---|
| Rule | `RXJS-011` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30)) |
| Severity | Warning |
| Library | `rxjs` 7.8.1 |
| Review | Confirmed by a script: 146, Confirmed by reading the code: 2 |

**Problem.** Since RxJS 7.2 the documented import site for pipeable operators is 'rxjs'; importing from 'rxjs/operators' is deprecated for almost all operators (only a few old operators such as merge/concat/zip/race/combineLatest/onErrorResumeNext/partition remain there) and the path is announced for removal in a future major. The module is still exported in 7.8.2, so the rule is advisory.

**Fix.** Import operators from 'rxjs' and use the *With operator variants (concatWith, mergeWith, zipWith, raceWith, combineLatestWith, onErrorResumeNextWith) or the static creation functions.

<details>
<summary>The first 50 of 148 places</summary>

- [src/10\_from/from.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/10_from/from.spec.ts#L2)
- [src/11\_fromEvent/fromEvent.spec.ts:3](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/11_fromEvent/fromEvent.spec.ts#L3)
- [src/14\_interval/interval.spec.ts:3](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/14_interval/interval.spec.ts#L3)
- [src/14\_interval/interval\_1000.spec.ts:3](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/14_interval/interval_1000.spec.ts#L3)
- [src/17\_throwError/throwError.spec.ts:3](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/17_throwError/throwError.spec.ts#L3)
- [src/18\_timer/exercise\_solution/countdown.spec.ts:3](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/18_timer/exercise_solution/countdown.spec.ts#L3)
- [src/18\_timer/timer.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/18_timer/timer.spec.ts#L4)
- [src/19\_iif/iif.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/19_iif/iif.spec.ts#L4)
- [src/20\_combineLatest/combineLatest.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/20_combineLatest/combineLatest.spec.ts#L4)
- [src/20\_combineLatest/exercise\_solution/combineLatest.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/20_combineLatest/exercise_solution/combineLatest.spec.ts#L4)
- [src/21\_concat/concat.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/21_concat/concat.spec.ts#L4)
- [src/21\_concat/exercise\_solution/concat.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/21_concat/exercise_solution/concat.spec.ts#L4)
- [src/22\_forkJoin/exercise\_solution/forkJoin.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/22_forkJoin/exercise_solution/forkJoin.spec.ts#L4)
- [src/22\_forkJoin/forkJoin.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/22_forkJoin/forkJoin.spec.ts#L4)
- [src/23\_merge/exercise\_solution/merge.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/23_merge/exercise_solution/merge.spec.ts#L4)
- [src/23\_merge/merge.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/23_merge/merge.spec.ts#L4)
- [src/24\_partition/exercise\_solution/partition.spec.ts:3](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/24_partition/exercise_solution/partition.spec.ts#L3)
- [src/24\_partition/partition.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/24_partition/partition.spec.ts#L4)
- [src/25\_race/exercise\_solution/race.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/25_race/exercise_solution/race.spec.ts#L4)
- [src/25\_race/race.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/25_race/race.spec.ts#L4)
- [src/26\_zip/zip.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/26_zip/zip.spec.ts#L4)
- [src/27\_buffer/buffer.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/27_buffer/buffer.spec.ts#L4)
- [src/27\_buffer/bufferCount.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/27_buffer/bufferCount.spec.ts#L4)
- [src/27\_buffer/bufferTime.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/27_buffer/bufferTime.spec.ts#L4)
- [src/27\_buffer/bufferToggle.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/27_buffer/bufferToggle.spec.ts#L4)
- [src/27\_buffer/bufferWhen.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/27_buffer/bufferWhen.spec.ts#L4)
- [src/27\_buffer/exercise\_solution/bufferToggle.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/27_buffer/exercise_solution/bufferToggle.spec.ts#L4)
- [src/28\_concatMap\_concatMapTo/concatMap.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/28_concatMap_concatMapTo/concatMap.spec.ts#L4)
- [src/28\_concatMap\_concatMapTo/exercise\_solution/concatMap.spec.ts:1](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/28_concatMap_concatMapTo/exercise_solution/concatMap.spec.ts#L1)
- [src/29\_exhaustMap/exercise\_solution/exhaustMap.spec.ts:3](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/29_exhaustMap/exercise_solution/exhaustMap.spec.ts#L3)
- [src/29\_exhaustMap/exhaustMap.spec.ts:4](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/29_exhaustMap/exhaustMap.spec.ts#L4)
- [src/30\_expand/exercise\_solution/expand.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/30_expand/exercise_solution/expand.spec.ts#L2)
- [src/30\_expand/expand.spec.ts:3](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/30_expand/expand.spec.ts#L3)
- [src/31\_groupBy/exercise\_solution/groupBy.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/31_groupBy/exercise_solution/groupBy.spec.ts#L2)
- [src/31\_groupBy/groupBy.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/31_groupBy/groupBy.spec.ts#L2)
- [src/32\_map/exercise\_solution/map.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/32_map/exercise_solution/map.spec.ts#L2)
- [src/32\_map/map.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/32_map/map.spec.ts#L2)
- [src/33\_mergeMap/exercise\_solution/mergeMap.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/33_mergeMap/exercise_solution/mergeMap.spec.ts#L2)
- [src/33\_mergeMap/mergeMap.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/33_mergeMap/mergeMap.spec.ts#L2)
- [src/34\_mergeScan/exercise\_solution/mergeScan.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/34_mergeScan/exercise_solution/mergeScan.spec.ts#L2)
- [src/34\_mergeScan/mergeScan.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/34_mergeScan/mergeScan.spec.ts#L2)
- [src/35\_pairwise/exercise\_solution/pairwise.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/35_pairwise/exercise_solution/pairwise.spec.ts#L2)
- [src/35\_pairwise/pairwise.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/35_pairwise/pairwise.spec.ts#L2)
- [src/36\_scan/exercise\_solution/scan.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/36_scan/exercise_solution/scan.spec.ts#L2)
- [src/36\_scan/scan.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/36_scan/scan.spec.ts#L2)
- [src/37\_switchScan/switchScan.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/37_switchScan/switchScan.spec.ts#L2)
- [src/38\_switchMap/exercise\_solution/switchMap.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/38_switchMap/exercise_solution/switchMap.spec.ts#L2)
- [src/38\_switchMap/switchMap.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/38_switchMap/switchMap.spec.ts#L2)
- [src/39\_window/exercise\_solution/window.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/39_window/exercise_solution/window.spec.ts#L2)
- [src/39\_window/window.spec.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/39_window/window.spec.ts#L2)

The list of checks contains all of them.

</details>

### 2. Warning: `RXJS-008`, 5 places

| | |
|---|---|
| Rule | `RXJS-008` ([source](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108)) |
| Severity | Warning |
| Library | `rxjs` 7.8.1 |
| Review | Confirmed by reading the code |

**Problem.** throwError() should receive an error factory; passing an error value is deprecated in RxJS 7.

**Fix.** Pass a factory such as () => new Error('message') so the error is created at subscription time.

<details>
<summary>All 5 places</summary>

- [src/17\_throwError/throwError.spec.ts:9](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/17_throwError/throwError.spec.ts#L9)
- [src/17\_throwError/throwError.spec.ts:14](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/17_throwError/throwError.spec.ts#L14)
- [src/17\_throwError/throwError.spec.ts:26](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/17_throwError/throwError.spec.ts#L26)
- [src/30\_expand/exercise\_solution/expand.spec.ts:9](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/30_expand/exercise_solution/expand.spec.ts#L9)
- [src/30\_expand/exercise\_solution/expand.spec.ts:19](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/30_expand/exercise_solution/expand.spec.ts#L19)

</details>

## Open checks

The following table groups the open checks by the reason that Code Assist recorded. We did not test these reasons by hand.

| Cause | Checks | Explanation |
|---|---:|---|
| A module or registration cannot be read | 1 | It is added in a way that the source does not show completely. |
| No separate reason recorded | 1 | Usually a project-wide gap, listed below, keeps these checks open. |
| **Total** | **2** | |

The scan also recorded these project-wide gaps:

- Syntax error TS1005 ([src/common\_mistakes/unnecessary\_rxjs.ts:19](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/common_mistakes/unnecessary_rxjs.ts#L19))
- Syntax error TS1005 ([src/common\_mistakes/unnecessary\_rxjs.ts:20](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/common_mistakes/unnecessary_rxjs.ts#L20))
- Syntax error TS1109 ([src/common\_mistakes/unnecessary\_rxjs.ts:20](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/common_mistakes/unnecessary_rxjs.ts#L20))

<details>
<summary>All 2 open checks</summary>

| # | Rule | Location | Recorded reason |
|---:|---|---|---|
| 1 | `RXJS-008` | [src/common\_mistakes/side\_effcts.spec.ts:23](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/common_mistakes/side_effcts.spec.ts#L23) | A condition decides whether rxjs#throwError runs |
| 2 | `RXJS-011` | [src/common\_mistakes/unnecessary\_rxjs.ts:2](https://github.com/rschaniel/rxjs_in_x_lessons/blob/6b80086293204ff72858558629c8360f92d0be1d/src/common_mistakes/unnecessary_rxjs.ts#L2) | - |

</details>

## Results by library

The following table lists the libraries in this project that have a rule pack.

| Library | Installed | Failed | Passed | Open | Not applicable |
|---|---|---:|---:|---:|---:|
| `rxjs` | 7.8.1 | 153 | 20 | 2 | 1 |
| `express` | 5.2.1 | 0 | 10 | 0 | 2 |
| `cors` | 2.8.5 | 0 | 0 | 0 | 4 |
| `vite` | 7.3.0 | 0 | 0 | 0 | 0 |
| **Total** | | **153** | **30** | **2** | **7** |

<details>
<summary>Results by rule (10 rules)</summary>

| Rule | Failed | Passed | Open | Not applicable |
|---|---:|---:|---:|---:|
| [`CORS-002`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L41-L46) | 0 | 0 | 0 | 2 |
| [`CORS-003`](https://github.com/expressjs/cors/blob/f00a8c1f0af727ffe5ed35f3b2d0b1a7eb4b65bb/lib/index.js#L208-L208) | 0 | 0 | 0 | 2 |
| [`EXPRESS-001`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L38-L44) | 0 | 2 | 0 | 0 |
| [`EXPRESS-005`](https://github.com/expressjs/express/blob/cf6722bf89a86905281d9160b6482e08166b5ef0/lib/application.js#L210-L214) | 0 | 8 | 0 | 0 |
| [`EXPRESS-019`](https://github.com/expressjs/serve-static/blob/76312e12c2754c226a685201ff43d785455d0590/index.js#L58-L60) | 0 | 0 | 0 | 2 |
| [`RXJS-002`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/operators/timeout.ts#L299-L321) | 0 | 3 | 0 | 0 |
| [`RXJS-005`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/defer.ts#L52-L56) | 0 | 6 | 0 | 0 |
| [`RXJS-008`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/observable/throwError.ts#L100-L108) | 5 | 5 | 1 | 0 |
| [`RXJS-010`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/src/internal/ajax/ajax.ts#L310-L314) | 0 | 6 | 0 | 0 |
| [`RXJS-011`](https://github.com/ReactiveX/rxjs/blob/e5351d02e225e275ac0e497c7b66eaa5f0c88791/docs_app/content/guide/importing.md#L11-L30) | 148 | 0 | 1 | 1 |

</details>

## Not covered

- **Other major versions.** The rules do not cover these installed versions: `vite` 7.3.0 (rules cover 8.x).
- **No rule pack.** 21 dependencies have no rules yet.

<details>
<summary>Dependencies without rules</summary>

`@hirez_io/observer-spy`, `@reactivex/rxjs`, `@types/jest`, `@types/jsdom`, `@typescript-eslint/parser`, `body-parser`, `connect-busboy`, `eslint`, `eslint-plugin-rxjs`, `esm`, `fs-extra`, `jest`, `jest-auto-spies`, `jest-environment-jsdom`, `jest-marbles`, `jsdom`, `json-server`, `path`, `rxjs-marbles`, `ts-jest`, `typescript`

</details>

## Reproduce

To repeat the scan, you need the same development version of Code Assist, which is not public. `$CODE_ASSIST` is its plugin folder.

```bash
git clone https://github.com/rschaniel/rxjs_in_x_lessons.git
cd rxjs_in_x_lessons
git checkout 6b80086293204ff72858558629c8360f92d0be1d
node "$CODE_ASSIST/dist/cli.cjs" init
node "$CODE_ASSIST/dist/cli.cjs" check --summary
```

`check` without `--summary` prints every check as JSON.

[All projects](../report.md) · [Report a mistake](https://github.com/girayk/code-assist-packs/issues)
